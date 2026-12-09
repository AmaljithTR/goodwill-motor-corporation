/** Placeholder until real photos exist: concentric dotted rings, in the same style as the home page network. */
export function PartArt({ seed = 0 }: { seed?: number }) {
  const rings = [18, 30, 42];
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Photo coming soon" className="art">
      {rings.map((r, i) => (
        <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeDasharray={`0.1 ${3.4 + i * 0.6}`} transform={`rotate(${seed * 17 + i * 30} 50 50)`} opacity={0.9 - i * 0.2} />
      ))}
      <circle cx="50" cy="50" r="4" fill="currentColor" />
    </svg>
  );
}

export const seedOf = (s: string) => [...s].reduce((t, c) => t + c.charCodeAt(0), 0) % 12;
