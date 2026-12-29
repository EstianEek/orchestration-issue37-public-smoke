const readReceipt = () => fs.readFileSync("receipt.txt", "utf8").trim();

const assert = require("node:assert/strict");
const fs = require("node:fs");
for (const {file, value, link} of [{"file":"receipt.txt","value":"Paid","task":"payment","link":{"criterionId":"d8694c4e-4f2d-4402-9601-4c3804f168df","path":"delivery.test.cjs","test":"payment"}},{"file":"summary.txt","value":"Payment recorded","task":"summary","link":{"criterionId":"6103b073-066b-4999-886d-4c3eff82099f","path":"delivery.test.cjs","test":"summary"}}]) {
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
