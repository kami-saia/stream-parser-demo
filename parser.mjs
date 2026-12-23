export function parseJsonLines(chunks) {
  let buf = '';
  const out = [];
  for (const chunk of chunks) {
    buf += chunk;
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (line) out.push(JSON.parse(line));
    }
  }
  if (buf.trim()) out.push(JSON.parse(buf.trim()));
  return out;
}
