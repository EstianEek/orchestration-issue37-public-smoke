const readReceipt = () => fs.readFileSync("receipt.txt", "utf8").trim();

const assert = require("node:assert/strict");
const fs = require("node:fs");
for (const {file, value, link} of [{"file":"receipt.txt","value":"Paid","task":"payment","link":{"criterionId":"79548fce-2f98-4ba2-8f58-88d7e1c8cc07","path":"delivery.test.cjs","test":"payment"}},{"file":"summary.txt","value":"Payment recorded","task":"summary","link":{"criterionId":"f8119d76-22a8-40a0-a820-4e35d7040c92","path":"delivery.test.cjs","test":"summary"}}]) {
  const actual = file === "receipt.txt" ? (typeof readReceipt === "function" ? readReceipt() : "Waiting") : fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() : "";
  try {
    assert.equal(actual, value);
    console.log("ORCHESTRATION_BASELINE_PASS " + JSON.stringify(link));
  } catch {
    console.log("ORCHESTRATION_BASELINE_FAILURE " + JSON.stringify(link));
    process.exitCode = 1;
  }
}
console.log("ORCHESTRATION_BASELINE_COMPLETE");
