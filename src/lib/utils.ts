export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDateDot(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[0]}.${parts[1]}.${parts[2]}`;
}

export function formatDateHK(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[0]} 年 ${Number(parts[1])} 月 ${Number(parts[2])} 日`;
}

export function getNormalizedBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBasePath(assetOrRoutePath: string): string {
  if (!assetOrRoutePath) return assetOrRoutePath;
  if (/^https?:\/\//i.test(assetOrRoutePath)) return assetOrRoutePath;
  const base = getNormalizedBasePath();
  const trimmed = assetOrRoutePath.replace(/^\/+/, '');
  return `${base}${trimmed}`;
}
