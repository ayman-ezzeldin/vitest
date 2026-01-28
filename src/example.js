export function longestWord(a, b) {
  if (a.trim().length > b.trim().length) return a
  return b
}