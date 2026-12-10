export function readingTimeMinutes(body: string): number {
  if (typeof body !== 'string') {
    return 1;
  }
  const words = body.split(/\s+/).filter((word) => word.length > 0);
  return Math.max(1, Math.ceil(words.length / 200));
}
