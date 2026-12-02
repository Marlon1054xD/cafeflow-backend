const assert = require("node:assert/strict");
const { test } = require("node:test");
const createBrowser = require("./browser");
const captureFailureEvidence = require("./evidence");
const captureSuccessEvidence = require("./success-evidence");
const AdminInventoryPage = require("./pages/AdminInventoryPage");
const LoginPage = require("./pages/LoginPage");

test("admin crea una cerveza y la ve en Inventario", async () => {
  let driver;
  let loginPage;
  try {
    driver = await createBrowser();
    loginPage = new LoginPage(driver, process.env.FRONTEND_BASE_URL);
    await loginPage.open();

    const loginOutcome = await loginPage.submit(
      process.env.E2E_ADMIN_USER_EMAIL,
      process.env.E2E_ADMIN_USER_PASSWORD,
    );
    assert.equal(loginOutcome, "success");
    assert.equal(await loginPage.currentPath(), "/catalogo");

    const adminPage = new AdminInventoryPage(driver);
    await adminPage.openFromCatalog();
    const inventory = await adminPage.createBeer({
      nombre: process.env.E2E_ADMIN_BEER_NAME,
      descripcion: "Cerveza de prueba creada por Selenium.",
      precio: 9200,
    });

    assert.match(inventory, new RegExp(process.env.E2E_ADMIN_BEER_NAME));
    assert.match(inventory, /9200\s*COP/);
    await captureSuccessEvidence(driver, "admin-inventario");
  } catch (error) {
    if (driver) {
      try {
        if (loginPage) {
          await loginPage.clearCredentialFields();
        }
        await captureFailureEvidence(driver, "admin-inventario");
      } catch (evidenceError) {
        console.error(
          `No se pudo capturar evidencia Selenium: ${evidenceError.message}`,
        );
      }
    } else {
      console.error("No se pudo abrir Chrome; no hay captura de navegador.");
    }
    throw error;
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
});
