import { View } from "react-native";

/**
 * Native stub. The shipping native app is a WebView shell over the web build
 * (see NativeWebViewShell), so SheetFrame.web.tsx is the real renderer.
 */
export default function SheetFrame(_props: { html: string; scheme: "dark" | "light"; title: string }) {
  return <View style={{ flex: 1 }} />;
}
