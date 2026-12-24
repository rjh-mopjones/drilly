import { router } from "expo-router";
import { openExternalSource } from "./content";
import type { SourceConfig } from "./parser";
import { hasPrivateCheatSheet } from "./privateContent";

/**
 * Open a source's cheat sheet. A public sheet is a static page and opens in a
 * new tab, carrying the app's theme in the hash. A private one has no URL, so
 * it opens on its own screen inside the app.
 */
export function openCheatSheet(source: SourceConfig, scheme: "dark" | "light"): void {
  if (!source.cheatSheetUrl) return;
  if (hasPrivateCheatSheet(source)) {
    router.push(`/cheatsheet/${source.id}` as never);
    return;
  }
  openExternalSource(`${source.cheatSheetUrl}#theme=${scheme}`);
}
