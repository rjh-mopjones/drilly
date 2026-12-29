import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform, View, useWindowDimensions } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Analytics } from "@vercel/analytics/react";
import { startAutoSync } from "../lib/autoSync";
import { startWidget } from "../lib/dailyStore";
import { SettingsProvider, useSettings } from "../lib/settings";
import { ThemeProvider, useTheme } from "../lib/theme";
import { ManifestProvider } from "../lib/manifest";
import { DesktopSidebar } from "../components/DesktopSidebar";
import { NativeWebViewShell } from "../components/NativeWebViewShell";

/** Width threshold for switching from mobile stack to desktop sidebar layout. */
const DESKTOP_BREAKPOINT_PX = 900;

// Register the offline service worker on web (this is also the code the
// Android WebView runs, so the in-app site gets durable offline caching).
// No-op on native and on browsers without SW support.
if (
  Platform.OS === "web" &&
  typeof navigator !== "undefined" &&
  "serviceWorker" in navigator
) {
  const register = () =>
    navigator.serviceWorker.register("/service-worker.js").catch(() => {});
  if (typeof document !== "undefined" && document.readyState === "complete") {
    register();
  } else if (typeof window !== "undefined") {
    window.addEventListener("load", register);
  }
}

// Inside the Android app (a WebView; its UA carries "; wv)") the page is a
// fixed-viewport app that scrolls internally, so browser pinch-zoom only
// clips it. Lock the viewport and refuse pinch at the document level. This
// does not reach the diagrams: React Flow's pane sets touch-action: none and
// handles pinch itself, and the intersection with pan-x pan-y is still none.
// Plain browsers keep their accessibility zoom.
if (
  Platform.OS === "web" &&
  typeof navigator !== "undefined" &&
  typeof document !== "undefined" &&
  /\bwv\b/.test(navigator.userAgent)
) {
  document
    .querySelector('meta[name="viewport"]')
    ?.setAttribute(
      "content",
      "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, shrink-to-fit=no",
    );
  document.documentElement.style.touchAction = "pan-x pan-y";
}

export default function RootLayout() {
  // Native (Android / iOS) is a thin WebView wrapper around the production
  // site. The web build of this same codebase IS the site — keeping a
  // single source of truth instead of maintaining native React Native
  // screens that mirror the web. See components/NativeWebViewShell.tsx.
  if (Platform.OS !== "web") {
    return (
      <SafeAreaProvider>
        <NativeWebViewShell />
      </SafeAreaProvider>
    );
  }

  // Vercel Web Analytics: anonymous page views, no cookies. Web branch only,
  // which also covers the Android app since its WebView loads this site.
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Analytics />
      <SafeAreaProvider>
        <SettingsProvider>
          <ThemeProvider>
            <ManifestProvider>
              <ThemedRoot />
            </ManifestProvider>
          </ThemeProvider>
        </SettingsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/**
 * Inside the providers so <StatusBar> can react to the theme palette.
 */
function ThemedRoot() {
  const palette = useTheme();
  const { layoutMode } = useSettings();
  const { width } = useWindowDimensions();
  useEffect(startAutoSync, []);
  useEffect(startWidget, []);
  // Desktop layout: web only, wide-enough viewport. The sidebar replaces
  // mobile's stack-back-and-forth navigation with persistent lateral nav.
  // The Settings "Layout" override forces it on or off when auto-detection
  // misbehaves; otherwise default is width-based at the 900px breakpoint.
  const autoIsDesktop =
    Platform.OS === "web" && width >= DESKTOP_BREAKPOINT_PX;
  const isDesktop =
    layoutMode === "desktop"
      ? Platform.OS === "web"
      : layoutMode === "mobile"
        ? false
        : autoIsDesktop;
  const anim: "slide_from_right" | "none" = isDesktop
    ? "none"
    : "slide_from_right";

  const stack = (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: palette.surface },
        headerTintColor: palette.textStrong,
        headerTitleStyle: { color: palette.textStrong },
        contentStyle: { backgroundColor: palette.bg },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="source/[id]"
        options={{
          // ItemList renders its own header chrome on mobile / narrow web
          // and the desktop sidebar covers desktop — so the Stack header
          // never adds anything useful here.
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="reader/[source]/[itemId]"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="cheatsheet/[id]"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="drill/index"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="drill/[source]"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="today/index"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="today/session"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="today/decks"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="today/stats"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
      <Stack.Screen
        name="today/graduated/[source]"
        options={{
          headerShown: false,
          animation: anim,
        }}
      />
    </Stack>
  );

  return (
    <>
      <StatusBar style={palette.scheme === "light" ? "dark" : "light"} />
      {isDesktop ? (
        <View style={{ flex: 1, flexDirection: "row", backgroundColor: palette.bg }}>
          <DesktopSidebar />
          <View style={{ flex: 1 }}>{stack}</View>
        </View>
      ) : (
        stack
      )}
    </>
  );
}
