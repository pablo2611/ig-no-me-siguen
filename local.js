const $ = (id) => document.getElementById(id);
const PAGE = 100;
const SNAPSHOT_KEY = "ig_snapshot_v1";
const GROUPS = { missing: "groupMissing", lost: "groupLost", gained: "groupGained", mutual: "groupMutual", fans: "groupFans", deleted: "groupDeleted" };

let report = null;
let snapshot = null;
let tab = "missing";
let limit = PAGE;
let notice = null; // Función que devuelve el aviso, para poder cambiar de idioma.
let failure = null;
let busy = false;

const photos = new Map(); // usuario → { id, photo }
let loadingPhotos = false;

async function send(type, payload = {}) {
  let response;
  try {
    response = await chrome.runtime.sendMessage({ type, context: { incognito: chrome.extension.inIncognitoContext }, ...payload });
  } catch (err) { throw Object.assign(err, { code: "worker" }); }
  if (!response?.ok) throw Object.assign(new Error(response?.error), { code: response?.code || "worker" });
  return response;
}
const photoUser = (name) => ({ username: name, ...photos.get(name.toLowerCase()) });

const profileUrl = (name) => `https://www.instagram.com/${encodeURIComponent(name)}/`;

function filtered() {
  const term = $("search").value.trim().toLowerCase().replace(/^@/, "");
  const list = report.groups[tab].filter((user) => user.name.toLowerCase().includes(term) && !($("hideKept").checked && UI.isKept(user.name)));
  const sort = $("sort").value;
  return list.sort((a, b) => (sort === "name" ? 0 : sort === "newest" ? b.at - a.at : (a.at || Infinity) - (b.at || Infinity)) || a.name.localeCompare(b.name));
}

function renderRow(user) {
  const row = document.createElement("div"), link = document.createElement("a"), avatar = document.createElement("button"), body = document.createElement("span"), name = document.createElement("strong");
  row.className = "cell person";
  link.className = "main"; link.href = profileUrl(user.name); link.target = "_blank"; link.rel = "noopener noreferrer";
  link.title = UI.t("openProfile");
  avatar.type = "button"; avatar.className = "avatar"; avatar.dataset.view = user.name;
  avatar.setAttribute("aria-label", UI.t("photoView", { u: user.name }));
  UI.fillAvatar(avatar, user.name, photos.get(user.name.toLowerCase())?.photo);
  body.className = "body"; name.textContent = user.name; body.append(name);
  if (user.at) {
    const small = document.createElement("small");
    small.textContent = UI.t(tab === "fans" || tab === "gained" ? "sinceFollower" : tab === "mutual" ? "mutualSince" : "since", { d: UI.date(user.at) });
    body.append(small);
  }
  link.append(body); row.append(avatar, link);
  if (tab === "missing" || tab === "lost") row.append(UI.keepButton(user.name));
  return row;
}

function renderList() {
  $("tabs").replaceChildren(...Object.entries(GROUPS)
    .filter(([key]) => report.groups[key] && (key !== "deleted" || report.groups[key].length))
    .map(([key, label]) => {
      const button = document.createElement("button"), count = document.createElement("b");
      button.type = "button"; button.dataset.tab = key;
      button.setAttribute("role", "tab"); button.setAttribute("aria-selected", String(key === tab));
      count.textContent = UI.num(report.groups[key].length);
      button.append(UI.t(label), count);
      return button;
    }));
  const list = filtered();
  $("moreBtn").hidden = list.length <= limit;
  $("exportBtn").disabled = !list.length;
  if (list.length) return $("rows").replaceChildren(...list.slice(0, limit).map(renderRow));
  const empty = document.createElement("div"), badge = document.createElement("span"), text = document.createElement("p");
  empty.className = "state"; badge.className = "badge"; badge.innerHTML = UI.icon($("search").value ? "text" : "check");
  text.textContent = UI.t($("search").value ? "emptySearch" : "emptyGroup");
  empty.append(badge, text);
  $("rows").replaceChildren(empty);
}

function render() {
  document.title = UI.t("pageTitle");
  $("search").placeholder = UI.t("search"); $("search").setAttribute("aria-label", UI.t("search"));
  $("dropIdle").hidden = busy || Boolean(failure); $("dropBusy").hidden = !busy; $("failure").hidden = busy || !failure;
  if (failure) {
    $("failTitle").textContent = UI.t(`${failure.code}_t`);
    $("failText").textContent = UI.t(failure.code, { f: failure.file || "" });
  }
  $("intro").hidden = Boolean(report); $("results").hidden = !report;
  $("forget").hidden = !snapshot;
  if (!report) return;
  const missing = report.groups.missing.length, mutual = report.groups.mutual.length;
  $("resultTitle").textContent = UI.t(missing === 0 ? "resultTitle0" : missing === 1 ? "resultTitle1" : "resultTitle", { n: UI.num(missing) });
  $("resultMeta").textContent = UI.t("resultMeta", { a: UI.num(report.following), b: UI.num(report.followers), c: UI.num(mutual) });
  const [a, b] = $("split").children;
  a.style.flex = missing; a.hidden = !missing;
  b.style.flex = mutual; b.hidden = !mutual;
  renderPhotos();
  $("notice").textContent = notice ? notice() : "";
  renderList();
}

function renderPhotos() {
  $("photosTitle").textContent = UI.t(loadingPhotos ? "loadPhotosStop" : "loadPhotos");
  const ready = [...photos.values()].filter((item) => item.photo).length;
  $("photosText").textContent = ready ? UI.t(loadingPhotos ? "photosProgress" : "photosDone", { n: UI.num(ready) }) : UI.t(loadingPhotos ? "working" : "loadPhotosText");
}

$("photosBtn").addEventListener("click", async () => {
  if (loadingPhotos) return send("STOP_PHOTOS").catch(() => {});
  if (!(await UI.confirm({ title: UI.t("loadPhotos"), text: UI.t("loadPhotosText"), action: UI.t("loadPhotosGo") }))) return;
  loadingPhotos = true; renderPhotos();
  try { await send("LOAD_PHOTOS"); }
  catch (err) {
    const key = `err_${err.code}`;
    if (err.code !== "cancelled") UI.toast(UI.t(UI.t(key) === key ? "err_unknown" : key), ["session", "login_required", "challenge", "rate_limit", "soft_block"].includes(err.code) ? { label: UI.t("openInstagram"), run: () => chrome.tabs.create({ url: "https://www.instagram.com/" }) } : undefined);
  } finally { loadingPhotos = false; renderPhotos(); }
});
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== "PHOTOS" || !loadingPhotos) return;
  for (const [name, id, photo] of msg.photos) photos.set(name, { id, photo });
  renderPhotos();
  // Solo se tocan los recuadros visibles: la lista no salta ni pierde el foco.
  for (const box of document.querySelectorAll("[data-view]")) {
    const found = photos.get(box.dataset.view.toLowerCase());
    if (found?.photo && !box.querySelector("img")) UI.fillAvatar(box, box.dataset.view, found.photo);
  }
});

async function analyze(files) {
  if (!files.length || busy) return;
  failure = null; report = null; busy = true;
  $("busyName").textContent = files.length === 1 ? files[0].name : "";
  render();
  try {
    // La pausa mínima deja ver el estado de carga y evita un parpadeo.
    const [data] = await Promise.all([LocalAnalysis.readFiles(files), new Promise((done) => setTimeout(done, 450))]);
    report = { ...LocalAnalysis.compare(data.followers, data.following), followerKeys: [...data.followers.keys()] };
    if (snapshot) Object.assign(report.groups, LocalAnalysis.diff(snapshot.followers, data.followers));
    const saved = snapshot?.at;
    notice = () => [saved && UI.t("compared", { d: UI.date(saved) }), data.skipped && UI.t("skipped", { n: UI.num(data.skipped) })].filter(Boolean).join(" ");
    tab = "missing"; limit = PAGE; $("search").value = "";
  } catch (err) {
    failure = typeof err.code === "string" ? err : { code: "errRead" };
  } finally {
    busy = false;
    $("files").value = "";
    render();
  }
  if (report) { scrollTo(0, 0); $("resultTitle").focus(); } else $("retry").focus();
}

for (const id of ["choose", "retry"]) $(id).addEventListener("click", () => $("files").click());
$("settingsBtn").addEventListener("click", () => $("settingsSheet").showModal());
$("files").addEventListener("change", () => analyze([...$("files").files]));
// Soltar un archivo fuera del recuadro no debe sacar al usuario de la página.
addEventListener("dragover", (event) => { event.preventDefault(); $("drop").classList.add("over"); });
addEventListener("dragleave", (event) => { if (!event.relatedTarget) $("drop").classList.remove("over"); });
addEventListener("drop", (event) => {
  event.preventDefault();
  $("drop").classList.remove("over");
  analyze([...event.dataTransfer.files]);
});

$("another").addEventListener("click", () => { report = null; notice = null; failure = null; render(); scrollTo(0, 0); $("choose").focus(); });
$("tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-tab]");
  if (!button) return;
  tab = button.dataset.tab; limit = PAGE;
  renderList();
  $("tabs").querySelector('[aria-selected="true"]').focus();
});
$("search").addEventListener("input", () => { limit = PAGE; renderList(); });
$("sort").addEventListener("change", renderList);
$("hideKept").addEventListener("change", renderList);
$("moreBtn").addEventListener("click", () => { limit += PAGE; renderList(); });
$("rows").addEventListener("click", (event) => {
  const view = event.target.closest("[data-view]");
  if (view) return UI.viewPhoto(photoUser(view.dataset.view), send);
  const keep = event.target.closest("[data-keep]");
  if (!keep) return;
  const name = keep.dataset.keep, kept = UI.isKept(name);
  UI.toggleKeep(name);
  UI.toast(UI.t(kept ? "unkeptToast" : "keptToast", { u: name }), { label: UI.t("undo"), run: () => UI.toggleKeep(name) });
});

// Se exporta lo que se está viendo: grupo, búsqueda y orden incluidos.
$("exportBtn").addEventListener("click", () => {
  $("exportText").textContent = UI.t("exportSheetText", { n: UI.num(filtered().length) });
  $("exportSheet").showModal();
});
$("exportSheet").addEventListener("click", async (event) => {
  const format = event.target.closest("[data-export]")?.dataset.export;
  if (!format) return;
  $("exportSheet").close();
  const list = filtered();
  if (format === "copy") {
    try { await navigator.clipboard.writeText(list.map((user) => user.name).join("\n")); UI.toast(UI.t("copied")); }
    catch { UI.toast(UI.t("err_unknown")); }
    return;
  }
  const { content, mime } = Report.build(format, {
    lang: UI.lang, title: UI.t(GROUPS[tab]), following: report.following, followers: report.followers,
    users: list.map((user) => ({ username: user.name, kept: UI.isKept(user.name) })),
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: `${mime};charset=utf-8` }));
  link.download = `ig_${tab}_${new Date().toISOString().slice(0, 10)}.${format}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  UI.toast(UI.t("exported"));
});

$("remember").addEventListener("click", async () => {
  try {
    const next = { at: Date.now(), followers: report.followerKeys };
    await chrome.storage.local.set({ [SNAPSHOT_KEY]: next });
    snapshot = next;
    UI.toast(UI.t("rememberSaved"));
  } catch { UI.toast(UI.t("errStorage")); }
  render();
});
$("forget").addEventListener("click", async () => {
  await chrome.storage.local.remove(SNAPSHOT_KEY);
  snapshot = null;
  UI.toast(UI.t("forgotten"));
  render();
});

UI.load(render).then(async () => {
  snapshot = (await chrome.storage.local.get(SNAPSHOT_KEY))[SNAPSHOT_KEY] || null;
  render();
});
