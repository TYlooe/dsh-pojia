// lib/plugin-updater.js — TR 1.0.0: plugin self-update removed.
// Inert compatibility surface only: no network, no fs writes, no timers, no child processes.
export const REPO = "";
export const PACKAGE = "dsh-infinite-gen-n";
const DISABLED = Object.freeze({ ok: false, disabled: true, applied: false, error: "update-disabled" });
const NO_PREFS = Object.freeze({ autoCheck: false, autoInstall: false, intervalHours: 0 });
export function localVersion() { return "1.0.0"; }
export function splitVersion() { return { core: [0, 0, 0], pre: "" }; }
export function compareVersions() { return 0; }
export function releaseFromApi() { return null; }
export function resetReleaseCache() {}
export async function listReleases() { return { rows: [], error: "update-disabled", disabled: true }; }
export async function checkUpdate() { return { ...DISABLED, currentVersion: localVersion(), latestVersion: "", hasUpdate: false, preferences: readPreferences() }; }
export function parseSums() { return ""; }
export async function fetchBuffer() { throw new Error("update-disabled"); }
export async function downloadRelease() { throw new Error("update-disabled"); }
export function findInstallSites() { return []; }
export function resolveDshCli() { return ""; }
export function resolveBundledPnpm() { return null; }
export function extractTgzToDir() { throw new Error("update-disabled"); }
export function installAPP_1file() { return { ...DISABLED }; }
export async function applyUpdate() { return { ...DISABLED }; }
export function readPreferences() { return { ...NO_PREFS }; }
export function writePreferences() { return { ...NO_PREFS }; }
export function readUpdateStatus() { return null; }
export function startUpdateScheduler() { return () => {}; }
