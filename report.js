/* Informes HTML, CSV y TXT. Lo usan el service worker y la página de análisis local. */
(function (root) {
  const TEXT = {
    es: { title: "No te siguen de vuelta", following: "Sigues", followers: "Te siguen", missing: "No te siguen", search: "Buscar usuario o nombre", copy: "Copiar usuarios", copied: "Copiado", kept: "Conservada", done: "Ya no la sigues", yes: "sí", no: "no",
      note: "Los datos reflejan el momento del análisis. Revisa cada perfil antes de decidir.", partial: "El análisis no terminó: solo aparecen las cuentas confirmadas hasta ese momento.", unresolved: "Instagram no devolvió datos de {n} cuentas; no se incluyen aquí.",
      columns: ["usuario", "nombre", "perfil", "conservada", "dejada_de_seguir"], empty: "No hay cuentas en este informe.", privacy: "Este archivo contiene nombres de usuario. Guárdalo como información privada." },
    en: { title: "Not following you back", following: "Following", followers: "Followers", missing: "Not following back", search: "Search username or name", copy: "Copy usernames", copied: "Copied", kept: "Kept", done: "Unfollowed", yes: "yes", no: "no",
      note: "Data reflects the moment of the analysis. Check each profile before deciding.", partial: "The analysis did not finish: only accounts confirmed up to that point are listed.", unresolved: "Instagram returned no data for {n} accounts; they are not included here.",
      columns: ["username", "name", "profile", "kept", "unfollowed"], empty: "There are no accounts in this report.", privacy: "This file contains usernames. Treat it as private information." },
  };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const url = (user) => `https://www.instagram.com/${encodeURIComponent(user.username)}/`;
  // Un nombre que empieza por =, +, - o @ se ejecutaría como fórmula en una hoja de cálculo.
  const cell = (value) => `"${String(value ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
  const notes = (data, t) => [data.partial && t.partial, data.unresolved && t.unresolved.replace("{n}", data.unresolved), t.note].filter(Boolean);

  function csv(data, t) {
    const lines = data.users.map((u) => [u.username, u.fullName, url(u), u.kept ? t.yes : t.no, u.unfollowed ? t.yes : t.no].map(cell).join(","));
    return `\uFEFF${[t.columns.join(","), ...lines].join("\r\n")}\r\n`;
  }

  function txt(data, t, date) {
    return [
      `${t.title}${data.account ? ` · ${data.account}` : ""}`, date, "",
      `${t.following}: ${data.following ?? "-"}`, `${t.followers}: ${data.followers ?? "-"}`, `${t.missing}: ${data.users.length}`, "",
      ...notes(data, t), "", ...data.users.map((u) => `@${u.username} - ${url(u)}`), "",
    ].join("\n");
  }

  function html(data, t, date, lang) {
    const rows = data.users.map((u) => {
      const photo = /^(https:\/\/|data:image\/(png|jpeg|webp|gif);base64,)/i.test(u.photo || "")
        ? `<img src="${esc(u.photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : "";
      const tag = u.unfollowed ? t.done : u.kept ? t.kept : "";
      return `<li data-q="${esc(`${u.username} ${u.fullName || ""}`.toLowerCase())}"><span class="av">${esc((u.username.match(/[a-z0-9]/i)?.[0] || "@").toUpperCase())}${photo}</span><div><a href="${esc(url(u))}" target="_blank" rel="noopener noreferrer">@${esc(u.username)}</a>${u.fullName ? `<small>${esc(u.fullName)}</small>` : ""}</div>${tag ? `<em>${esc(tag)}</em>` : ""}</li>`;
    }).join("");
    return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><style>
:root{--bg:#f2f2f7;--cell:#fff;--fill:#e5e5ea;--line:rgb(60 60 67/.18);--text:#000;--muted:#66666d;--brand:#d63d27;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root{--bg:#000;--cell:#1c1c1e;--fill:#2c2c2e;--line:rgb(120 120 128/.32);--text:#fff;--muted:#a1a1a8;--brand:#ff6f5b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI Variable Text","Segoe UI",system-ui,sans-serif}main{max-width:720px;margin:auto;padding:44px 20px}
h1{margin:0;font-size:clamp(32px,6vw,46px);line-height:1.06;letter-spacing:-.035em}p{margin:8px 0;color:var(--muted);font-size:15px;max-width:66ch}
dl{display:flex;margin:24px 0;padding:16px 0;border-radius:16px;background:var(--cell);text-align:center}dl div{flex:1;padding:0 6px}dl div+div{border-left:1px solid var(--line)}dt{color:var(--muted);font-size:13px}dd{margin:0;font-size:28px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}dl div:last-child dd{color:var(--brand)}
.tools{display:flex;gap:8px;margin:22px 0 12px}input,button{font:inherit;color:inherit;height:42px;border:0;background:var(--fill)}input{flex:1;min-width:0;padding:0 14px;border-radius:12px}button{padding:0 18px;border-radius:21px;font-weight:600;cursor:pointer}button:active{opacity:.6}
ul{list-style:none;margin:0;padding:0;border-radius:16px;overflow:hidden;background:var(--cell)}li{position:relative;display:flex;align-items:center;gap:13px;padding:10px 14px;min-width:0}li[hidden]{display:none}li+li::before{content:"";position:absolute;top:0;left:69px;right:0;border-top:1px solid var(--line)}
.av{position:relative;width:42px;height:42px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:var(--fill);color:var(--muted);font-weight:600}.av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
li div{min-width:0;flex:1}a{display:block;color:inherit;font-weight:500;text-decoration:none;overflow-wrap:anywhere}a:hover{text-decoration:underline}small{display:block;color:var(--muted)}em{font-size:13px;font-style:normal;color:var(--muted)}:focus-visible{outline:2px solid #0a84ff;outline-offset:2px}
</style></head><body><main><h1>${esc(t.title)}</h1><p>${data.account ? `${esc(data.account)} · ` : ""}${esc(date)}</p>
<dl><div><dt>${t.following}</dt><dd>${esc(data.following ?? "—")}</dd></div><div><dt>${t.followers}</dt><dd>${esc(data.followers ?? "—")}</dd></div><div><dt>${esc(t.missing)}</dt><dd>${data.users.length}</dd></div></dl>
${notes(data, t).map((note) => `<p>${esc(note)}</p>`).join("")}
<div class="tools"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}"><button id="copy" type="button">${t.copy}</button></div>
${rows ? `<ul>${rows}</ul>` : `<p>${t.empty}</p>`}<p style="margin-top:30px">${t.privacy}</p></main>
<script>const items=[...document.querySelectorAll("li")],visible=()=>items.filter(i=>!i.hidden);
q.oninput=()=>{const s=q.value.trim().toLowerCase().replace(/^@/,"");for(const i of items)i.hidden=!i.dataset.q.includes(s)};
copy.onclick=async()=>{await navigator.clipboard.writeText(visible().map(i=>i.querySelector("a").textContent.slice(1)).join("\\n"));copy.textContent="${t.copied}";setTimeout(()=>copy.textContent="${t.copy}",1500)};</script></body></html>`;
  }

  root.Report = {
    build(format, data) {
      const lang = data.lang === "en" ? "en" : "es";
      const t = data.title ? { ...TEXT[lang], title: data.title, missing: data.title } : TEXT[lang];
      const date = new Date().toLocaleString(lang === "en" ? "en-US" : "es-ES", { dateStyle: "long", timeStyle: "short" });
      if (format === "csv") return { content: csv(data, t), mime: "text/csv" };
      if (format === "html") return { content: html(data, t, date, lang), mime: "text/html" };
      return { content: txt(data, t, date), mime: "text/plain" };
    },
  };
})(globalThis);
