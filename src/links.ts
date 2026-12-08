export function roomIdFromUrl(url: string | null): string | null {
  if (!url) return null;
  const match = /^(?:https:\/\/social-games\.pages\.dev|socialgames:\/\/)(?:\/)?room\/#([a-z0-9]+)$/i.exec(url);
  return match?.[1] ?? null;
}
