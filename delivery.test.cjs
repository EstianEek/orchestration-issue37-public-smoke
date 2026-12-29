const readReceipt = () => fs.readFileSync("receipt.txt", "utf8").trim();

const assert = require("node:assert/strict");
const fs = require("node:fs");
for (const {file, value, link} of [{"file":"receipt.txt","value":"Paid","task":"payment","link":{"criterionId":"6f0bd118-dda5-447e-8e47-317f9ea6b97f","path":"delivery.test.cjs","test":"payment"}},{"file":"summary.txt","value":"Payment recorded","task":"summary","link":{"criterionId":"7b698b95-0a3f-467c-b8ca-df49851b3d19","path":"delivery.test.cjs","test":"summary"}}]) {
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
