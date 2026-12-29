/* Lectura y comparación de los JSON de conexiones de Instagram. Sin red ni acceso a la página. */
(function (root) {
  const VALID = /^[a-zA-Z0-9._]{1,30}$/;
  const MAX_BYTES = 100 * 1024 * 1024;
  const problem = (code, file = "") => Object.assign(new Error(code), { code, file });

  // Distingue followers_1.json y following.json de otros archivos como following_hashtags.json.
  function kindOf(path) {
    const match = /(?:^|[\\/])(followers|following)(?:_\d+)?(?: ?\(\d+\))?\.(json|html)$/i.exec(path);
    return match ? { kind: match[1].toLowerCase(), html: match[2].toLowerCase() === "html" } : null;
  }

  // Devuelve { users: Map(clave → { name, at }), skipped }.
  function parseList(data, kind) {
    const list = Array.isArray(data) ? data : data?.[`relationships_${kind}`];
    if (!Array.isArray(list)) throw problem("errFormat");
    const users = new Map();
    let skipped = 0;
    for (const item of list) {
      const entries = Array.isArray(item?.string_list_data) ? item.string_list_data : [];
      const raw = entries.find((entry) => typeof entry?.value === "string")?.value || item?.title || "";
      const name = String(raw).trim().replace(/^@/, "");
      if (!VALID.test(name)) { skipped++; continue; }
      const at = Number(entries.find((entry) => Number(entry?.timestamp) > 0)?.timestamp || 0) * 1000;
      if (!users.has(name.toLowerCase())) users.set(name.toLowerCase(), { name, at });
    }
    if (list.length && !users.size) throw problem("errFormat");
    return { users, skipped };
  }

  function compare(followers, following) {
    const groups = { missing: [], mutual: [], fans: [], deleted: [] };
    for (const [key, user] of following) {
      if (followers.has(key)) groups.mutual.push(user);
      else groups[/^_+deleted_+/i.test(key) ? "deleted" : "missing"].push(user);
    }
    for (const [key, user] of followers) if (!following.has(key)) groups.fans.push(user);
    return { followers: followers.size, following: following.size, groups };
  }

  // Cambios en los seguidores respecto a una lista de claves guardada.
  function diff(savedKeys, followers) {
    const saved = new Set(savedKeys);
    return {
      lost: [...saved].filter((key) => !followers.has(key)).map((name) => ({ name, at: 0 })),
      gained: [...followers].filter(([key]) => !saved.has(key)).map(([, user]) => user),
    };
  }

  // Acepta una mezcla de ZIP y JSON y devuelve las dos listas unidas.
  async function readFiles(files) {
    const sources = [];
    let html = false, left = MAX_BYTES;
    const add = (path, read) => {
      const info = kindOf(path);
      if (info?.html) html = true;
      else if (info) sources.push({ kind: info.kind, name: path.split(/[\\/]/).pop(), read });
    };
    for (const file of files) {
      if (!/\.zip$/i.test(file.name)) { add(file.name, async (max) => { if (file.size > max) throw new Error("size"); return file.text(); }); continue; }
      let list;
      try { list = await root.Zip.entries(file); } catch (err) { throw problem(err.name === "NotReadableError" || err.name === "NotFoundError" ? "errRead" : "errZip"); }
      for (const entry of list) add(entry.name, (max) => root.Zip.text(file, entry, max));
    }
    const kinds = new Set(sources.map((source) => source.kind));
    if (html && kinds.size < 2) throw problem("errHtml");
    if (!sources.length) throw problem("errEmpty");
    if (!kinds.has("followers")) throw problem("errFollowers");
    if (!kinds.has("following")) throw problem("errFollowing");

    const result = { followers: new Map(), following: new Map(), skipped: 0 };
    for (const source of sources) {
      let data;
      try {
        const text = await source.read(left);
        left -= text.length;
        data = JSON.parse(text);
      } catch (err) {
        if (err.message === "size") throw problem("errSize");
        throw problem(["NotReadableError", "NotFoundError"].includes(err.name) ? "errRead" : "errJson", source.name);
      }
      try {
        const { users, skipped } = parseList(data, source.kind);
        result.skipped += skipped;
        for (const [key, user] of users) if (!result[source.kind].has(key)) result[source.kind].set(key, user);
      } catch (err) { throw problem(err.code || "errFormat", source.name); }
    }
    return result;
  }

  root.LocalAnalysis = { kindOf, parseList, compare, diff, readFiles };
})(globalThis);
