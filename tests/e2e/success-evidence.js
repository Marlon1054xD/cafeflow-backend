const fs = require("node:fs/promises");
const path = require("node:path");

async function captureSuccessEvidence(driver, testName, screenshot) {
  const evidenceDirectory =
    process.env.E2E_EVIDENCE_DIR ||
    path.resolve(__dirname, "../../reports/e2e");
  const safeName = testName.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const filePath = path.join(evidenceDirectory, `${safeName}-aprobado.png`);

  await fs.mkdir(evidenceDirectory, { recursive: true });
  try {
    await fs.writeFile(
      filePath,
      screenshot || (await driver.takeScreenshot()),
      { encoding: "base64", flag: "wx" },
    );
  } catch (error) {
    if (error.code !== "EEXIST") {
      throw error;
    }
    console.log(`Evidencia existente conservada en ${filePath}`);
    return filePath;
  }
  console.log(`Evidencia Selenium guardada en ${filePath}`);
  return filePath;
}

module.exports = captureSuccessEvidence;
