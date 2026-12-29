const $ = (id) => document.getElementById(id);
const PAGE = 100;
const REPO_ISSUES = "https://github.com/pablo2611/ig-no-me-siguen/issues/new";
const BUSY = ["detecting", "running", "downloading", "unfollowing"];
// Avisos de Instagram: nunca se ofrece reintentar, primero hay que mirar la cuenta.
const GUARDS = ["rate_limit", "soft_block", "challenge"];

let state = { status: "idle" };
let view = "home";
let tab = "pending";
let limit = PAGE;
let problem = null; // Error de la interfaz: { code, detail }.
let current = null; // Cuenta abierta en la hoja de perfil.
let amount = 5;
const rowCache = new Map();

const users = () => state.result?.notFollowingBack || [];
const isDone = (user) => Boolean(user.unfollowedAt || user.unfollowStatus === "done");
const isBusy = () => BUSY.includes(state.status);
const isLocked = () => Boolean(state.safety?.locked && Number(state.safety.lockedUntil) > Date.now());
const cleanName = (user) => String(user.username || "").replace(/^@+/, "");
const userKey = (user) => String(user.id || user.username);
const candidates = () => users().filter((user) => user.id && !isDone(user) && !UI.isKept(cleanName(user)));
const photoUser = (user) => ({ id: user.id, username: cleanName(user), photo: user.profilePicData || user.profilePic });
const hasAnalysis = () => state.status !== "idle" || users().length > 0;
const openTab = (url) => chrome.tabs.create({ url });
const openProfile = (user) => openTab(`https://www.instagram.com/${encodeURIComponent(cleanName(user))}/`);
const openLocal = () => openTab(chrome.runtime.getURL("local.html"));

async function send(type, payload = {}) {
  let response;
  try {
    const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
    const context = { tabId: active?.id ?? null, incognito: Boolean(active?.incognito) };
    response = await chrome.runtime.sendMessage({ type, context, ...payload });
  } catch (err) {
    throw Object.assign(err, { code: "worker" });
  }
  if (!response) throw Object.assign(new Error("Sin respuesta"), { code: "worker" });
  if (!response.ok) throw Object.assign(new Error(response.error), { code: response.code });
  if (response.alreadyRunning) UI.toast(UI.t("running"));
  return response;
}

// Toda acción pasa por aquí: evita dobles pulsaciones y convierte los fallos en un aviso con salida.
const working = new Set();
const act = (action) => async (event) => {
  if (working.has(action)) return;
  working.add(action);
  try { problem = null; await action(event); } catch (err) { showProblem(err); } finally { working.delete(action); }
};

function showProblem(err) {
  problem = { code: err?.code, detail: err?.message || String(err) };
  for (const sheet of document.querySelectorAll("dialog[open]")) sheet.close();
  go("live");
}

function go(next) {
  view = next;
  $("homeScreen").classList.toggle("away", view !== "home");
  $("liveScreen").classList.toggle("away", view === "home");
  render();
}

/* ---------- Errores ---------- */

function currentProblem() {
  if (problem) return problem;
  if (state.status === "error") return { code: state.errorCode, detail: state.error };
  return null;
}

function problemActions(code) {
  const instagram = { text: "openInstagram", run: () => openTab("https://www.instagram.com/") };
  const local = { text: "useExport", run: openLocal };
  if (code === "worker") return [{ text: "reload", run: () => chrome.runtime.reload() }];
  if (GUARDS.includes(code)) return users().length ? [instagram] : [instagram, local];
  // Con resultados en pantalla y sin punto guardado, «Reintentar» los borraría: basta con cerrar el aviso.
  const canRetry = !users().length || state.resumeAvailable;
  const retry = { text: "retry", run: state.resumeAvailable && code !== "account_changed" ? resume : detect };
  const dismiss = { text: "ok", run: act(async () => { if (state.status === "error") await send("DISMISS_ERROR"); render(); }) };
  if (["quota", "nothing", "locked"].includes(code)) return [dismiss];
  if (["session", "login_required"].includes(code)) return canRetry ? [instagram, retry] : [instagram, dismiss];
  return canRetry ? [retry, local] : [dismiss];
}

function buildProblem(box, info, compact) {
  const known = info.code && UI.t(`err_${info.code}`) !== `err_${info.code}`;
  const code = known ? info.code : "unknown";
  box.style.setProperty("--tone", GUARDS.includes(code) || code === "quota" || code === "locked" ? "var(--warn)" : "var(--bad)");
  const badge = document.createElement("span");
  badge.className = "badge"; badge.innerHTML = UI.icon(code === "locked" ? "pause" : "alert");
  const title = document.createElement(compact ? "strong" : "h2");
  title.textContent = UI.t(`err_${code}`);
  const text = document.createElement("p");
  text.textContent = UI.t(`err_${code}_x`) + (code === "quota" && state.quota?.resetAt ? ` ${UI.t("availableAgain", { t: UI.date(state.quota.resetAt, true) })}` : "");
  const actions = document.createElement("div");
  actions.className = compact ? "row-actions" : "stack";
  problemActions(code).forEach((action, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = UI.t(action.text);
    button.className = `btn${compact ? "" : " big"}${index === 0 ? " primary" : ""}`;
    button.addEventListener("click", action.run);
    actions.append(button);
  });
  box.replaceChildren(badge, title, text, actions);
  if (compact || !info.detail) return;
  const tech = document.createElement("details"), summary = document.createElement("summary"), detail = document.createElement("code");
  tech.className = "tech"; summary.textContent = UI.t("details"); detail.textContent = info.detail;
  tech.append(summary, detail); box.append(tech);
}

function buildLock(box) {
  box.style.setProperty("--tone", "var(--warn)");
  const badge = document.createElement("span"), title = document.createElement("strong"), text = document.createElement("p"), actions = document.createElement("div");
  badge.className = "badge"; badge.innerHTML = UI.icon("pause");
  const code = state.safety.guard;
  title.textContent = code === "manual" || !GUARDS.concat("login_required").includes(code) ? UI.t("err_locked") : UI.t(`err_${code}`);
  text.textContent = UI.t("lockedUntil", { t: UI.date(state.safety.lockedUntil, true) });
  actions.className = "row-actions";
  const button = (key, run, primary) => {
    const el = document.createElement("button");
    el.type = "button"; el.className = `btn${primary ? " primary" : ""}`; el.textContent = UI.t(key); el.addEventListener("click", run);
    actions.append(el);
  };
  if (code !== "manual") button("openInstagram", () => openTab("https://www.instagram.com/"), true);
  button("unlock", unlock);
  box.replaceChildren(badge, title, text, actions);
}

/* ---------- Pantallas ---------- */

function percent() {
  if (state.status === "unfollowing") return state.unfollow?.total ? (state.unfollow.done / state.unfollow.total) * 100 : 0;
  if (state.status === "detecting") return 4;
  if (state.status === "done") return 100;
  const { count = 0, total = 0, phase } = state.progress || {};
  const part = total ? Math.min(1, count / total) : 0;
  return phase === "following" ? 5 + part * 35 : 40 + part * 60;
}

function countdown() {
  const left = Math.round((Number(state.unfollow?.nextRunAt || 0) - Date.now()) / 1000);
  return left > 0 ? UI.t("nextIn", { t: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` }) : "";
}

function headline() {
  const { status, counts = {}, unfollow = {} } = state;
  const found = users().length;
  const checked = UI.t("ofChecked", { a: UI.num(counts?.checked || 0), b: UI.num(counts?.following || 0) });
  if (status === "detecting") return [UI.t("detecting"), UI.t("canClose")];
  if (status === "running" && state.progress?.phase === "following") return [UI.t("reading"), `${UI.num(state.progress.count)} / ${UI.num(state.progress.total)}`];
  if (status === "running") return [UI.t("checking"), `${checked} · ${UI.t("foundSoFar", { n: UI.num(found) })}`];
  if (status === "unfollowing") return [UI.t("unfollowingTitle"), [UI.t("unfollowProgress", { a: unfollow.done || 0, b: unfollow.total || 0 }), countdown()].filter(Boolean).join(" · ")];
  if (status === "awaiting_confirm") return [`@${state.account?.username || ""}`, `${UI.num(state.account?.followingCount)} ${UI.t("following")}`];
  if (status === "cancelled" && state.resumeAvailable) return [UI.t("stopped"), checked];
  const unresolved = state.result?.unresolved ? UI.t("unresolved", { n: UI.num(state.result.unresolved) }) : "";
  return [`${UI.num(found)} ${UI.t("notBack")}`, unresolved || `${UI.num(state.account?.followingCount)} ${UI.t("following")} · ${UI.num(state.account?.followerCount)} ${UI.t("followers")}`];
}

function renderHome() {
  const show = hasAnalysis();
  $("lastBox").hidden = !show;
  if (!show) return;
  const { status } = state;
  const key = status === "error" ? "lastError" : status === "unfollowing" ? "lastUnfollowing" : isBusy() ? "lastRunning" : state.resumeAvailable ? "lastPaused" : null;
  $("lastTitle").textContent = key ? UI.t(key) : state.account?.username ? `@${state.account.username}` : UI.t("lastSection");
  $("lastText").textContent = status === "error" ? UI.t(UI.t(`err_${state.errorCode}`) === `err_${state.errorCode}` ? "err_unknown" : `err_${state.errorCode}`) : headline()[key ? 1 : 0];
  $("lastCount").textContent = key || !users().length ? "" : UI.num(users().length);
  $("lastIcon").innerHTML = UI.icon(status === "error" ? "alert" : isBusy() ? "live" : state.resumeAvailable ? "pause" : "check");
  $("lastBtn").querySelector(".value").style.strokeDasharray = `${percent()} 100`;
}

function rowFor(user) {
  const name = cleanName(user), kept = UI.isKept(name), done = isDone(user);
  const note = done ? UI.t("unfollowed") : user.unfollowStatus === "pending" ? UI.t("unfollowPending") : user.unfollowStatus === "error" ? UI.t("unfollowFailed") : user.fullName || "";
  // Se reutiliza la fila si no cambió: sin parpadeos mientras avanza el análisis.
  const signature = [name, note, kept, done, UI.lang, user.profilePicData ? 1 : user.profilePic].join("|");
  const cached = rowCache.get(userKey(user));
  if (cached?.signature === signature) return cached.row;
  const row = document.createElement("div");
  row.className = `cell person${done ? " done" : ""}`;
  const main = document.createElement("button"), avatar = document.createElement("span"), body = document.createElement("span"), title = document.createElement("strong");
  main.type = "button"; main.className = "main"; main.dataset.user = userKey(user);
  avatar.className = "avatar"; UI.fillAvatar(avatar, name, user.profilePicData || user.profilePic);
  body.className = "body"; title.textContent = name; body.append(title);
  if (note) { const small = document.createElement("small"); small.textContent = note; if (user.unfollowStatus === "error") small.className = "bad"; body.append(small); }
  main.append(avatar, body); row.append(main);
  if (!done) row.append(UI.keepButton(name));
  rowCache.set(userKey(user), { signature, row });
  return row;
}

function emptyState(icon, title, text) {
  const box = document.createElement("div");
  box.className = "state";
  box.innerHTML = `<span class="badge">${UI.icon(icon)}</span>`;
  const p = document.createElement("p");
  if (title) { const h = document.createElement("h2"); h.textContent = title; box.append(h); }
  p.textContent = text; box.append(p);
  return box;
}

function renderList() {
  const groups = { pending: [], kept: [], done: [] };
  for (const user of users()) groups[isDone(user) ? "done" : UI.isKept(cleanName(user)) ? "kept" : "pending"].push(user);
  const labels = { pending: "tabPending", kept: "tabKept", done: "tabDone" };
  const tabs = $("tabs");
  if (!tabs.children.length) for (const key of Object.keys(labels)) {
    const button = document.createElement("button");
    button.type = "button"; button.dataset.tab = key; button.setAttribute("role", "tab");
    button.append(document.createElement("span"), document.createElement("b"));
    tabs.append(button);
  }
  for (const button of tabs.children) {
    button.setAttribute("aria-selected", String(button.dataset.tab === tab));
    button.children[0].textContent = UI.t(labels[button.dataset.tab]);
    button.children[1].textContent = UI.num(groups[button.dataset.tab].length);
  }
  const term = $("search").value.trim().toLowerCase().replace(/^@/, "");
  const list = groups[tab].filter((user) => `${cleanName(user)} ${user.fullName || ""}`.toLowerCase().includes(term));
  if ($("sort").value === "name") list.sort((a, b) => cleanName(a).localeCompare(cleanName(b)));
  $("moreBtn").hidden = list.length <= limit;
  let nodes = list.slice(0, limit).map(rowFor);
  if (!nodes.length) {
    nodes = [term ? emptyState("text", "", UI.t("emptySearch"))
      : tab === "kept" ? emptyState("star", "", UI.t("emptyKept"))
      : tab === "done" ? emptyState("unfollow", "", UI.t("emptyDone"))
      : isBusy() ? emptyState("live", "", UI.t("emptyWaiting"))
      : state.status === "done" && !users().length && !state.result?.unresolved ? emptyState("check", UI.t("allGood"), UI.t("allGoodText"))
      : emptyState("check", "", UI.t("emptyPending"))];
  }
  const box = $("rows");
  if (nodes.length !== box.children.length || nodes.some((node, i) => node !== box.children[i])) box.replaceChildren(...nodes);
}

function render() {
  renderHome();
  const { status, account } = state;
  const busy = isBusy(), info = currentProblem(), hasUsers = users().length > 0;
  const compact = hasUsers;
  const paused = !busy && Boolean(state.resumeAvailable);

  $("navTitle").textContent = account?.username ? `@${account.username}` : UI.t("liveTitle");
  $("problem").hidden = !info || compact;
  if (info && !compact) buildProblem($("problem"), info, false);
  // Un aviso de Instagram ya viene con su pausa: se muestra una sola tarjeta.
  const lockCard = isLocked() && (!info || (compact && !problem && GUARDS.includes(info.code)));
  $("banner").hidden = !(lockCard || (info && compact));
  if (lockCard) buildLock($("banner")); else if (info && compact) buildProblem($("banner"), info, true);

  $("hero").hidden = Boolean(info && !compact);
  $("hero").classList.toggle("done", !busy && status !== "awaiting_confirm");
  const [title, text] = headline();
  $("heroTitle").textContent = title; $("heroText").textContent = text;
  const value = Math.round(percent());
  $("ring").setAttribute("aria-valuenow", value); $("ring").setAttribute("aria-label", title);
  $("ring").querySelector(".value").style.strokeDasharray = `${value} 100`;
  const src = account?.profilePicData || account?.profilePic || "", key = `${account?.username || ""}|${src}`;
  if ($("accountAvatar").dataset.key !== key) { $("accountAvatar").dataset.key = key; UI.fillAvatar($("accountAvatar"), account?.username || "", src); }

  $("results").hidden = !state.result || Boolean(info && !compact) || (status === "running" && state.progress?.phase === "following");
  if (!$("results").hidden) renderList();

  $("stopBtn").hidden = !["detecting", "running", "unfollowing"].includes(status);
  $("resumeBtn").hidden = !paused || Boolean(info) || lockCard && state.safety.guard !== "manual";
  $("confirmBtn").hidden = status !== "awaiting_confirm";
  const tools = !busy && hasUsers && $("resumeBtn").hidden;
  $("exportBtn").hidden = !(tools || (paused && hasUsers));
  $("autoBtn").hidden = !tools; $("autoBtn").disabled = isLocked() || !candidates().length || paused;
  $("againBtn").hidden = !(tools || (status === "done" && !busy));
  // La pausa manual solo afecta a dejar de seguir; un aviso de Instagram también frena el análisis.
  $("againBtn").disabled = isLocked() && state.safety.guard !== "manual";
  $("toolbar").hidden = [...$("toolbar").children].every((el) => el.hidden);
  $("clearBtn").disabled = busy || !hasAnalysis();
  $("pauseBtn").disabled = isLocked();
}

function setState(next) {
  // Los avisos del service worker no incluyen la cuota: se conserva la última conocida.
  state = { quota: state.quota, ...(next || { status: "idle" }) };
  if (!next?.quota && state.unfollow?.quota) state.quota = state.unfollow.quota;
  if (isBusy()) problem = null;
  render();
}

const loadState = async () => setState((await send("GET_STATE")).state);

/* ---------- Acciones ---------- */

const detect = act(async () => {
  if (isBusy()) return go("live");
  if (!navigator.onLine) throw Object.assign(new Error("navigator.onLine = false"), { code: "offline" });
  if (users().length && !(await UI.confirm({ title: UI.t("replaceTitle"), text: UI.t("replaceText"), action: UI.t("replaceGo") }))) return render();
  tab = "pending"; limit = PAGE; $("search").value = "";
  setState({ status: "detecting" });
  go("live");
  if ((await send("DETECT_ACCOUNT", { autoStart: true })).alreadyRunning) await loadState();
});
const resume = act(() => send("RESUME_ANALYSIS"));
const unlock = act(async () => {
  if (!(await UI.confirm({ title: UI.t("unlockTitle"), text: UI.t("unlockText"), action: UI.t("unlock") }))) return render();
  await send("CLEAR_SAFETY_LOCK");
  await loadState();
});

$("localBtn").addEventListener("click", openLocal);
$("detectBtn").addEventListener("click", detect);
$("againBtn").addEventListener("click", detect);
$("resumeBtn").addEventListener("click", resume);
$("lastBtn").addEventListener("click", () => go("live"));
$("backBtn").addEventListener("click", () => { problem = null; go("home"); });
$("confirmBtn").addEventListener("click", act(() => send("START_ANALYSIS")));
$("stopBtn").addEventListener("click", act(() => send("STOP_ANALYSIS")));
for (const button of document.querySelectorAll("[data-open]")) button.addEventListener("click", () => $(button.dataset.open).showModal());

$("tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-tab]");
  if (button) { tab = button.dataset.tab; limit = PAGE; renderList(); }
});
$("search").addEventListener("input", () => { limit = PAGE; renderList(); });
$("sort").addEventListener("change", renderList);
$("moreBtn").addEventListener("click", () => { limit += PAGE; renderList(); });

const keep = act(async (name) => {
  const kept = UI.isKept(name);
  await UI.toggleKeep(name);
  UI.toast(UI.t(kept ? "unkeptToast" : "keptToast", { u: name }), { label: UI.t("undo"), run: () => UI.toggleKeep(name) });
});

$("rows").addEventListener("click", (event) => {
  const star = event.target.closest("[data-keep]"), main = event.target.closest("[data-user]");
  if (star) return keep(star.dataset.keep);
  if (!main) return;
  current = users().find((user) => userKey(user) === main.dataset.user);
  const name = cleanName(current);
  UI.fillAvatar($("profileAvatar"), name, current.profilePicData || current.profilePic);
  const photoBox = $("profileAvatar"), token = photoBox.dataset.photo;
  photoBox.setAttribute("aria-label", UI.t("photoView", { u: name }));
  UI.getHd(photoUser(current), send).then((src) => UI.swapPhoto(photoBox, src, token)).catch(() => {});
  $("profileName").textContent = `@${name}`; $("profileFull").textContent = current.fullName || "";
  $("profileKeepText").textContent = UI.t(UI.isKept(name) ? "unkeepAction" : "keepAction");
  $("profileKeep").hidden = isDone(current);
  $("profileUnfollow").hidden = isDone(current) || !current.id;
  $("profileUnfollow").disabled = isBusy() || isLocked();
  $("profileSheet").showModal();
});
$("profileAvatar").addEventListener("click", () => { $("profileSheet").close(); UI.viewPhoto(photoUser(current), send); });
$("profileOpen").addEventListener("click", () => openProfile(current));
$("profileKeep").addEventListener("click", () => { $("profileSheet").close(); keep(cleanName(current)); });
$("profileUnfollow").addEventListener("click", act(async () => {
  const user = current, u = cleanName(user);
  $("profileSheet").close();
  if (!(await UI.confirm({ title: UI.t("unfollowAsk", { u }), text: UI.t("unfollowAskText"), action: UI.t("unfollow"), danger: true }))) return;
  await send("START_UNFOLLOW", { limit: 1, target: { id: user.id, username: user.username } });
  UI.toast(UI.t("unfollowStarted", { u }));
}));

$("exportBtn").addEventListener("click", () => $("exportSheet").showModal());
$("exportSheet").addEventListener("click", act(async (event) => {
  const format = event.target.closest("[data-export]")?.dataset.export;
  if (!format) return;
  $("exportSheet").close();
  if (format === "copy") await navigator.clipboard.writeText(users().map(cleanName).join("\n"));
  else {
    UI.toast(UI.t("working"));
    try { await send("EXPORT", { format, lang: UI.lang }); } catch (err) {
      if (/cancel/i.test(err.message)) return; // Se cerró la ventana de guardar: no es un error.
      throw err;
    }
  }
  UI.toast(UI.t(format === "copy" ? "copied" : "exported"));
}));

const maxAmount = () => Math.min(state.quota?.remainingWindow ?? 12, candidates().length);
function renderAmount() {
  $("autoLimit").textContent = amount;
  $("autoLess").disabled = amount <= 1; $("autoMore").disabled = amount >= maxAmount();
  $("autoStart").disabled = !$("autoRisk").checked;
}
$("autoBtn").addEventListener("click", act(async () => {
  await loadState();
  const quota = state.quota || { remainingWindow: 12, windowLimit: 12 };
  if (quota.remainingWindow < 1) throw Object.assign(new Error(""), { code: "quota" });
  amount = Math.min(5, maxAmount());
  $("autoText").textContent = UI.t("autoText", { n: quota.remainingWindow, max: quota.windowLimit });
  $("autoRisk").checked = false;
  renderAmount();
  $("autoSheet").showModal();
}));
$("autoLess").addEventListener("click", () => { amount--; renderAmount(); });
$("autoMore").addEventListener("click", () => { amount++; renderAmount(); });
$("autoRisk").addEventListener("change", renderAmount);
$("autoStart").addEventListener("click", act(async () => { $("autoSheet").close(); await send("START_UNFOLLOW", { limit: amount }); }));

$("pauseBtn").addEventListener("click", act(async () => {
  $("settingsSheet").close();
  if (!(await UI.confirm({ title: UI.t("pauseTitle"), text: UI.t("pauseAskText"), action: UI.t("pauseGo") }))) return;
  await send("SAFETY_PAUSE"); await loadState();
  UI.toast(UI.t("pausedToast"));
}));
$("clearBtn").addEventListener("click", act(async () => {
  $("settingsSheet").close();
  if (!(await UI.confirm({ title: UI.t("deleteTitle"), text: UI.t("deleteText"), action: UI.t("deleteGo"), danger: true }))) return;
  await send("CLEAR_STATE");
  go("home"); UI.toast(UI.t("deleted"));
}));
$("reportBtn").addEventListener("click", () => {
  // Las issues son públicas: nunca se incluyen usuarios, IDs ni listas.
  const detail = String(currentProblem()?.detail || "").replace(/@[\w.]+/g, "@…").replace(/\bID \d+/g, "ID …");
  const body = `**Qué pasó / What happened**\n\n\n---\nVersión: ${chrome.runtime.getManifest().version}\nEstado: ${state.status} / ${currentProblem()?.code || "-"}\nDetalle: ${detail || "-"}\n\n_No incluyas nombres de usuario, exportaciones ni capturas con datos personales._`;
  openTab(`${REPO_ISSUES}?${new URLSearchParams({ body })}`);
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "STATE") setState(msg.state);
  if (msg.type === "CLEARED") { tab = "pending"; rowCache.clear(); setState(null); }
});
addEventListener("unhandledrejection", (event) => showProblem(event.reason));
setInterval(() => { if (view === "live" && state.status === "unfollowing") $("heroText").textContent = headline()[1]; }, 1000);

function localize() {
  $("search").placeholder = UI.t("search"); $("search").setAttribute("aria-label", UI.t("search"));
  $("version").textContent = `IG · No me siguen ${chrome.runtime.getManifest().version}`;
  render();
}
UI.load(localize).then(async () => {
  localize();
  try { await loadState(); } catch (err) { return showProblem(err); }
  // Si hay algo en marcha o pendiente de atención, se abre directamente ahí.
  if (isBusy() || state.status === "error" || state.status === "awaiting_confirm") go("live");
}).finally(() => requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("still"))));
