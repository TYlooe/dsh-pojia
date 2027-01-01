// lib/host-patch/host-update-hook.js — 更新功能已移除（TR）。
// 仅保留卸载流程依赖的 pluginRoot() 与空操作导出；不再发起任何网络请求或改写安装目录。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const PLUGIN_ROOT = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..", "..");
const DISABLED_ERROR = "update-disabled";
export function pluginRoot() { return PLUGIN_ROOT; }
export function localVersion() {
  try { return String(JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, "package.json"), "utf8")).version || ""); } catch { return ""; }
}
export function normalizeChannel() { return "stable"; }
export function versionIsNewer() { return false; }
export function latestStableVersion() { return ""; }
export function hideListedVersion() { return true; }
export function readChannelState() { return { channel: "stable", pin: "" }; }
export function channelPublic() { return { channel: "stable", channelLabel: "", pin: "" }; }
export function realPath(dir) { try { return fs.realpathSync(dir); } catch { return path.resolve(String(dir || ".")); } }
export function isLinkSpec(spec) { const s = String(spec || ""); return /^(link|file):/i.test(s) || s === "." || /^\.\.?(?:[/\\]|$)/.test(s); }
export function resolveLinkDir(profileDir, spec) { const raw = String(spec).replace(/^(link|file):/i, ""); return path.resolve(profileDir, raw); }
export function findPurgeProfiles() { return []; }
export function profilePluginDir() { return ""; }
export function safeUpdateRef() { return ""; }
export function markCurrent(versions) { return Array.isArray(versions) ? versions : []; }
export async function checkUpdate() { return { ok: false, disabled: true, hasUpdate: false, hasBeta: false, localVersion: localVersion(), remoteVersion: "", error: DISABLED_ERROR, versions: [], lanes: {} }; }
export function lastUpdateResult() { return null; }
export async function applyUpdate() { return { ok: false, disabled: true, applied: false, hasUpdate: false, needRestart: false, reloadClient: false, restartAfter: false, needsFullQuit: false, reapplied: false, needsRetry: false, error: DISABLED_ERROR, versions: [], lanes: {} }; }
export async function switchChannel() { return { ok: false, disabled: true, applied: false, error: DISABLED_ERROR }; }
export async function switchVersion() { return { ok: false, disabled: true, applied: false, error: DISABLED_ERROR }; }
export async function handleUpdateOp() { return { ok: false, disabled: true, applied: false, error: DISABLED_ERROR }; }
export async function autoUpdateIfNeeded() { return { auto: true, skipped: "disabled", hasUpdate: false, ok: false, disabled: true, error: "", channel: "stable", channelLabel: "", pin: "" }; }
