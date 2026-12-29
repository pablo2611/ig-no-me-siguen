/* Lector mínimo de ZIP. Solo lee del archivo las partes necesarias, así que admite exportaciones grandes. */
(function (root) {
  const TAIL = 65557; // Cierre del ZIP (22 bytes) más el comentario más largo posible.
  const bytes = async (blob, start, end) => new DataView(await blob.slice(start, end).arrayBuffer());

  async function entries(blob) {
    const from = Math.max(0, blob.size - TAIL);
    const tail = await bytes(blob, from, blob.size);
    let end = tail.byteLength - 22;
    while (end >= 0 && tail.getUint32(end, true) !== 0x06054b50) end--;
    if (end < 0) throw new Error("zip");
    let count = tail.getUint16(end + 10, true), size = tail.getUint32(end + 12, true), offset = tail.getUint32(end + 16, true);
    // ZIP64: los valores reales están en un registro aparte.
    if (offset === 0xffffffff || count === 0xffff || size === 0xffffffff) {
      if (end < 20 || tail.getUint32(end - 20, true) !== 0x07064b50) throw new Error("zip");
      const at = Number(tail.getBigUint64(end - 12, true));
      const big = await bytes(blob, at, at + 56);
      count = Number(big.getBigUint64(32, true)); size = Number(big.getBigUint64(40, true)); offset = Number(big.getBigUint64(48, true));
    }
    const dir = await bytes(blob, offset, offset + size);
    const list = [];
    for (let p = 0, i = 0; i < count; i++) {
      if (dir.getUint32(p, true) !== 0x02014b50) throw new Error("zip");
      const nameLength = dir.getUint16(p + 28, true), extraLength = dir.getUint16(p + 30, true);
      const entry = {
        name: new TextDecoder().decode(new Uint8Array(dir.buffer, p + 46, nameLength)),
        encrypted: Boolean(dir.getUint16(p + 8, true) & 1), method: dir.getUint16(p + 10, true),
        packed: dir.getUint32(p + 20, true), size: dir.getUint32(p + 24, true), offset: dir.getUint32(p + 42, true),
      };
      for (let x = p + 46 + nameLength, stop = x + extraLength; x + 4 <= stop; x += 4 + dir.getUint16(x + 2, true)) {
        if (dir.getUint16(x, true) !== 1) continue;
        let q = x + 4;
        for (const key of ["size", "packed", "offset"]) if (entry[key] === 0xffffffff) { entry[key] = Number(dir.getBigUint64(q, true)); q += 8; }
      }
      list.push(entry);
      p += 46 + nameLength + extraLength + dir.getUint16(p + 32, true);
    }
    return list;
  }

  async function text(blob, entry, maxBytes) {
    if (entry.encrypted || ![0, 8].includes(entry.method)) throw new Error("zip");
    const head = await bytes(blob, entry.offset, entry.offset + 30);
    if (head.getUint32(0, true) !== 0x04034b50) throw new Error("zip");
    const start = entry.offset + 30 + head.getUint16(26, true) + head.getUint16(28, true);
    let stream = blob.slice(start, start + entry.packed).stream();
    if (entry.method === 8) stream = stream.pipeThrough(new DecompressionStream("deflate-raw"));
    // Se cuenta lo descomprimido de verdad: el tamaño declarado podría ser falso.
    const chunks = [];
    let total = 0;
    for (const reader = stream.getReader(); ;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > maxBytes) { await reader.cancel(); throw new Error("size"); }
      chunks.push(value);
    }
    return new Blob(chunks).text();
  }

  root.Zip = { entries, text };
})(globalThis);
