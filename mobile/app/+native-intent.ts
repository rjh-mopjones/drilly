/**
 * Expo Router runs this on native for each link that opens the app. The shell in
 * _layout.tsx is the only native screen and handles links itself, so the router
 * always gets the root. A path it did not know would replace the shell with its
 * "unmatched route" screen.
 */
export function redirectSystemPath(): string {
  return "/";
}
