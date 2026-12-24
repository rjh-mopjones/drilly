import { getWord } from "./drillSync";
import type { SourceConfig } from "./parser";

/**
 * Sources only some sync words can see.
 *
 * They are not static files. The server keeps them outside the deploy and
 * hands them to a word on its access list, so both the list of sources and
 * each one's markdown come from the API, and only while a sync word is set.
 */

/** Stamped on `file` by the API; no static file lives at such a path. */
const FILE_PREFIX = "private/";

export function isPrivateSource(cfg: SourceConfig): boolean {
  return cfg.file.startsWith(FILE_PREFIX);
}

async function ask(body: { word: string; id?: string; sheet?: true }): Promise<Response> {
  return fetch("/api/private-content", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/**
 * The private sources this device's word may read. Never throws: no word, a
 * word with no access and being offline all mean "none", and the public
 * library must keep working in every one of those cases.
 */
export async function loadPrivateSources(): Promise<SourceConfig[]> {
  try {
    const word = await getWord();
    if (!word) return [];
    const res = await ask({ word });
    if (!res.ok) return [];
    const { sources } = (await res.json()) as { sources?: SourceConfig[] };
    return Array.isArray(sources) ? sources : [];
  } catch {
    return [];
  }
}

export async function loadPrivateMarkdown(cfg: SourceConfig): Promise<string> {
  const res = await ask({ word: await getWord(), id: cfg.id });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching private source ${cfg.id}`);
  const { markdown } = (await res.json()) as { markdown: string };
  return markdown;
}

/**
 * A private source's cheat sheet is not a page on the site, so it cannot be
 * opened by URL like a public one. The push script marks such a source with a
 * `cheatSheetUrl` under the same prefix, and the app shows the HTML itself.
 */
export function hasPrivateCheatSheet(cfg: SourceConfig): boolean {
  return cfg.cheatSheetUrl?.startsWith(FILE_PREFIX) ?? false;
}

export async function loadPrivateCheatSheet(sourceId: string): Promise<string> {
  const res = await ask({ word: await getWord(), id: sourceId, sheet: true });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching cheat sheet ${sourceId}`);
  const { html } = (await res.json()) as { html: string };
  return html;
}

/** Public sources first; a private id can never shadow a public one. */
export function withPrivateSources(
  publicSources: SourceConfig[],
  privateSources: SourceConfig[],
): SourceConfig[] {
  const taken = new Set<string>(publicSources.map((s) => s.id));
  return [...publicSources, ...privateSources.filter((s) => !taken.has(s.id))];
}
