import fs from "node:fs";

const PKG_PATH = new URL("../package.json", import.meta.url);

function readPkgVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(PKG_PATH, "utf8"));
    return String(pkg.version || "1.0.0");
  } catch {
    return "1.0.0";
  }
}

export const PLUGIN_ID = "dsh-infinite-gen-n";
export const PLUGIN_NAME = "TR";
export const PKG_VERSION = readPkgVersion();
export const SUPPORTED_DSH_MIN = "0.2.0-rc.1";
export const SUPPORTED_DSH_MAX = "0.4.1-alpha.1";
export const SUPPORTED_DSH_RANGE = `${SUPPORTED_DSH_MIN} ~ ${SUPPORTED_DSH_MAX}`;

export const ABOUT_INFO = Object.freeze({
  name: "TR",
  version: PKG_VERSION,
});
