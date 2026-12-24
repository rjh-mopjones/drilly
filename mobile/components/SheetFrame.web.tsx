import { createElement, useMemo } from "react";

interface Props {
  /** A complete, standalone HTML document. */
  html: string;
  scheme: "dark" | "light";
  title: string;
}

/**
 * Shows a cheat sheet's HTML inside the app. The sheet is a full document with
 * its own styles and scripts, so it gets a frame of its own, sandboxed without
 * same-origin access: it can run its diagram script but cannot read the app's
 * storage. A sheet normally takes its theme from the URL hash, which a frame
 * fed from a string does not have, so the theme is written onto <html> here.
 */
export default function SheetFrame({ html, scheme, title }: Props) {
  const srcDoc = useMemo(
    () => html.replace(/<html\b/i, `<html data-theme="${scheme}"`),
    [html, scheme],
  );
  return createElement("iframe", {
    title,
    srcDoc,
    sandbox: "allow-scripts",
    style: { flex: 1, width: "100%", height: "100%", border: "none" },
  });
}
