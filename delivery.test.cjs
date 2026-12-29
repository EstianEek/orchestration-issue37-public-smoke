const readReceipt = () => fs.readFileSync("receipt.txt", "utf8").trim();

const assert = require("node:assert/strict");
const fs = require("node:fs");
for (const {file, value, link} of [{"file":"receipt.txt","value":"Paid","task":"payment","link":{"criterionId":"0bb6a4ef-650a-411b-9875-016bb9b98b6a","path":"delivery.test.cjs","test":"payment"}},{"file":"summary.txt","value":"Payment recorded","task":"summary","link":{"criterionId":"4a4d49aa-258c-40e8-9e52-5a5b9ccaf02e","path":"delivery.test.cjs","test":"summary"}}]) {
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
