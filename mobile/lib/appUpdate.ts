/** Checks GitHub for a newer release of the Android app. Page side. */

/** The repo that vercel.json sends /drilly.apk to. */
const LATEST_RELEASE = "https://api.github.com/repos/rjh-mopjones/drilly/releases/latest";

function parseVersion(version: string): number[] {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) throw new Error(`Not a version: ${version}`);
  return match.slice(1).map(Number);
}

/** Throws if either is not `X.Y.Z`, with or without a leading `v`. */
export function isNewer(candidate: string, installed: string): boolean {
  const a = parseVersion(candidate);
  const b = parseVersion(installed);
  const differs = a.findIndex((n, i) => n !== b[i]);
  return differs >= 0 && a[differs] > b[differs];
}

/** The tag of the latest release if it is newer than `installed`, else null. */
export async function findUpdate(installed: string): Promise<string | null> {
  // The service worker answers any GET it has seen before from its cache, so
  // without a new URL each time the first answer would be the answer for good.
  const res = await fetch(`${LATEST_RELEASE}?t=${Date.now()}`);
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  const { tag_name: tag } = await res.json();
  return isNewer(String(tag), installed) ? tag : null;
}
