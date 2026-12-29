/** Accepts a plain YouTube video ID or any common YouTube link; returns the 11-character ID, or null. */
export function extractYouTubeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  const match = text.match(/(?:youtu\.be\/(?:embed\/)?|live\/|embed\/|shorts\/|[?&]v=)([\w-]{11})/);
  return match ? match[1] : null;
}
