export function formatFileSize(bytes?: number): string | null {
  if (!bytes) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function parseExifDate(value: unknown): Date | null {
  if (!value) return null;
  if (typeof value === "number") return new Date(value);
  const str = String(value).replace(/^(\d{4}):(\d{2}):(\d{2}) /, "$1-$2-$3T");
  const date = new Date(str);
  return isNaN(date.getTime()) ? null : date;
}

export function formatShutterSpeed(exposureTime?: number): string | null {
  if (!exposureTime) return null;
  if (exposureTime >= 1) return `${exposureTime}s`;
  return `1/${Math.round(1 / exposureTime)}s`;
}
