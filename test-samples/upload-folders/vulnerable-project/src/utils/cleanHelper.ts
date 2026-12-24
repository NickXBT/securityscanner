// Clean file — should produce 0 findings
export function formatScore(score: number): string {
  const clamped = Math.max(0, Math.min(100, score));
  return `${clamped}/100`;
}
