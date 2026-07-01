// Runs on whatever node the runner resolves for a "node24" JavaScript action.
// On Linux arm32: stock runner -> node20; PR #155 patched runner -> node22.
const version = process.version; // e.g. "v22.22.3"
console.log(`action-runtime-node-version=${version}`);

const major = parseInt(version.replace(/^v/, "").split(".")[0], 10);
if (major === 22) {
  console.log("PASS: node24-targeted action ran on Node.js 22 (PR #155 wiring works).");
} else {
  console.log(`FAIL: expected Node.js 22, got ${version}. node22 wiring is not active.`);
  process.exit(1);
}
