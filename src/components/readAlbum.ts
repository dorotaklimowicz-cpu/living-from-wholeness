// DISCO stores MP3s uncompressed. Read the directory and slice the original
// file locally, without extracting to disk or sending any audio to the server.
export async function readAlbum(zip: File) {
  const view = async (offset: number, length: number) =>
    new DataView(await zip.slice(offset, offset + length).arrayBuffer());
  const end = await view(zip.size - 22, 22);
  if (end.getUint32(0, true) !== 0x06054b50) throw Error("Unsupported archive");
  const count = end.getUint16(10, true);
  const size = end.getUint32(12, true);
  const offset = end.getUint32(16, true);
  if (count > 500 || size > 2000000 || offset + size > zip.size - 22) throw Error("Invalid directory");
  const dir = await view(offset, size);
  const songs: File[] = [];
  let p = 0;
  for (let i = 0; i < count; i++) {
    if (dir.getUint32(p, true) !== 0x02014b50) throw Error("Invalid entry");
    const length = dir.getUint16(p + 28, true);
    const path = new TextDecoder().decode(new Uint8Array(dir.buffer, p + 46, length));
    const name = path.split("/").pop() || "";
    if (/\.mp3$/i.test(name) && !name.startsWith(".")) {
      if (dir.getUint16(p + 10, true) || (dir.getUint16(p + 8, true) & 1)) throw Error("Compressed or encrypted");
      const start = dir.getUint32(p + 42, true);
      const header = await view(start, 30);
      if (header.getUint32(0, true) !== 0x04034b50) throw Error("Invalid header");
      const from = start + 30 + header.getUint16(26, true) + header.getUint16(28, true);
      const to = from + dir.getUint32(p + 20, true);
      if (to > offset || to <= from) throw Error("Invalid track");
      songs.push(new File([zip.slice(from, to)], name, { type: "audio/mpeg" }));
    }
    p += 46 + length + dir.getUint16(p + 30, true) + dir.getUint16(p + 32, true);
  }
  if (!songs.length) throw Error("No MP3s");
  return songs;
}
