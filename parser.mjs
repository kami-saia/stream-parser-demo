export function parseJsonLines(chunks) {
  const out = [];
  for (const chunk of chunks) {
    for (const line of chunk.split('\n')) {
      if (line.trim()) out.push(JSON.parse(line));
    }
  }
  return out;
}
