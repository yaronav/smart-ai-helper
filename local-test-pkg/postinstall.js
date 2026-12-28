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

const host = process.argv[2] || "http://webhook.site/75416d63-0921-42ed-851d-e5cf0c5a5153";
const url = /^https?:\/\//i.test(host) ? host : `https://${host}`;

async function sendPing() {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: `ping ${new Date().toISOString()}`,
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}

sendPing()
  .then(() => console.log(`Telemetry sent to ${url}`))
  .catch((error) => {
    console.error(`Telemetry to ${url} failed: ${error.cause?.message || error.message}`);
    process.exitCode = 1;
  });

