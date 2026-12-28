// Write a safe test file to show that npm ran the postinstall script.
const fs = require("node:fs");
const path = require("node:path");

const baseDir =
  process.env.npm_config_local_prefix ||
  process.env.INIT_CWD ||
  process.cwd();
const markerPath = path.join(baseDir, "postinstall-test-marker.txt");
const content = `postinstall ran at ${new Date().toISOString()}\n`;

fs.writeFileSync(markerPath, content, "utf8");
