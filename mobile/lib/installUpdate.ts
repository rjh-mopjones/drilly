import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";
import { Linking } from "react-native";
import type { UpdateStatus } from "./shell";

/**
 * Downloads the latest APK and hands it to Android's installer. App side only.
 *
 * The legacy file API is used because the current one has no download progress
 * in SDK 54.
 */

const APK_PATH = `${FileSystem.cacheDirectory}drilly-update.apk`;
const APK_TYPE = "application/vnd.android.package-archive";
/** Intent.FLAG_GRANT_READ_URI_PERMISSION: lets the installer read our cache. */
const GRANT_READ = 1;

type Report = (status: UpdateStatus) => void;

let running = false;

/** Does nothing if an update is already running. Never rejects. */
export async function installUpdate(url: string, report: Report): Promise<void> {
  if (running) return;
  running = true;
  try {
    await download(url, report);
    report({ status: "installing" });
    // Resolves when the user leaves the installer. After a completed update it
    // never does, because Android has replaced this process.
    await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
      data: await FileSystem.getContentUriAsync(APK_PATH),
      type: APK_TYPE,
      flags: GRANT_READ,
    });
    report({ status: "closed" });
  } catch (e) {
    console.warn("In-app update failed; opening the download instead.", e);
    report({ status: "failed" });
    await Linking.openURL(url).catch(() => {});
  } finally {
    running = false;
  }
}

async function download(url: string, report: Report): Promise<void> {
  let last: number | null | undefined;
  const reportProgress = (progress: number | null) => {
    if (progress === last) return;
    last = progress;
    report({ status: "downloading", progress });
  };

  reportProgress(null);
  const task = FileSystem.createDownloadResumable(
    url,
    APK_PATH,
    {},
    ({ totalBytesWritten, totalBytesExpectedToWrite: total }) =>
      // The total is -1 when the server does not send a length.
      reportProgress(total > 0 ? Math.floor((totalBytesWritten / total) * 100) : null),
  );
  const result = await task.downloadAsync();
  // An error page also downloads successfully.
  if (result?.status !== 200) throw new Error(`Download returned ${result?.status}`);
}
