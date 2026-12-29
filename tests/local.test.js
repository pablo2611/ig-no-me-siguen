const test = require("node:test");
const assert = require("node:assert/strict");
const zlib = require("node:zlib");
require("../zip.js");
require("../local-core.js");
require("../report.js");
const { kindOf, parseList, compare, diff, readFiles } = globalThis.LocalAnalysis;

const follower = (value, timestamp = 1700000000) => ({ title: "", string_list_data: [{ value, timestamp }] });
const followed = (title, timestamp = 1700000000) => ({ title, string_list_data: [{ href: `https://www.instagram.com/_u/${title}`, timestamp }] });
const file = (name, data) => new File([typeof data === "string" ? data : JSON.stringify(data)], name);

function zip(files) {
  const parts = [], dir = [];
  let offset = 0;
  for (const [name, content, method = 8] of files) {
    const raw = Buffer.from(content), body = method ? zlib.deflateRawSync(raw) : raw, label = Buffer.from(name);
    const local = Buffer.alloc(30), central = Buffer.alloc(46);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(method, 8); local.writeUInt16LE(label.length, 26);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(method, 10); central.writeUInt32LE(body.length, 20); central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(label.length, 28); central.writeUInt32LE(offset, 42);
    parts.push(local, label, body); dir.push(central, label);
    offset += 30 + label.length + body.length;
  }
  const directory = Buffer.concat(dir), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return new File([...parts, directory, end], "instagram.zip");
}

test("reconoce solo los archivos de conexiones", () => {
  assert.equal(kindOf("connections/followers_and_following/followers_12.json").kind, "followers");
  assert.equal(kindOf("following.json").kind, "following");
  assert.equal(kindOf("followers_1.html").html, true);
  assert.equal(kindOf("following_hashtags.json"), null);
  assert.equal(kindOf("recently_unfollowed_profiles.json"), null);
});

test("lee ambos formatos y omite entradas no válidas", () => {
  assert.deepEqual([...parseList([follower("Ana"), follower("ana"), follower("no válido")], "followers").users.keys()], ["ana"]);
  const result = parseList({ relationships_following: [followed("beto"), { title: "" }] }, "following");
  assert.equal(result.users.get("beto").at, 1700000000000);
  assert.equal(result.skipped, 1);
  assert.throws(() => parseList({ otra: [] }, "following"), { code: "errFormat" });
});

test("separa los grupos sin distinguir mayúsculas", () => {
  const a = parseList([follower("Ana"), follower("fan")], "followers").users;
  const b = parseList([followed("ana"), followed("beto"), followed("__deleted__abc")], "following").users;
  const names = Object.fromEntries(Object.entries(compare(a, b).groups).map(([key, list]) => [key, list.map((user) => user.name)]));
  assert.deepEqual(names, { missing: ["beto"], mutual: ["ana"], fans: ["fan"], deleted: ["__deleted__abc"] });
});

test("compara con un análisis guardado", () => {
  const change = diff(["ana", "beto"], parseList([follower("Ana"), follower("Carla")], "followers").users);
  assert.deepEqual(change.lost.map((user) => user.name), ["beto"]);
  assert.deepEqual(change.gained.map((user) => user.name), ["Carla"]);
});

test("lee el ZIP y une las partes, comprimidas o no", async () => {
  const data = await readFiles([zip([
    ["x/followers_1.json", JSON.stringify([follower("ana")])],
    ["x/followers_2.json", JSON.stringify([follower("beto")]), 0],
    ["x/following.json", JSON.stringify({ relationships_following: [followed("carla")] })],
    ["x/following_hashtags.json", "{"],
  ])]);
  assert.deepEqual([...data.followers.keys()], ["ana", "beto"]);
  assert.deepEqual([...data.following.keys()], ["carla"]);
});

test("explica qué falla en los archivos", async () => {
  const code = (files) => readFiles(files).then(() => null, (err) => err.code);
  assert.equal(await code([file("a.zip", "nada")]), "errZip");
  assert.equal(await code([file("foto.json", [])]), "errEmpty");
  assert.equal(await code([file("followers_1.html", "")]), "errHtml");
  assert.equal(await code([file("followers_1.json", [])]), "errFollowing");
  assert.equal(await code([file("following.json", [])]), "errFollowers");
  assert.equal(await code([file("followers_1.json", "{"), file("following.json", [])]), "errJson");
});

test("los informes escapan HTML y neutralizan fórmulas", () => {
  const data = { lang: "es", users: [{ username: "ana", fullName: '=HYPERLINK("x")<script>' }] };
  const html = Report.build("html", data).content;
  assert.ok(!html.includes('("x")<script>') && html.includes("&lt;script&gt;"));
  assert.ok(Report.build("csv", data).content.includes(`"'=HYPERLINK(""x"")`));
});
