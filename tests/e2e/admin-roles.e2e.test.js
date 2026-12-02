const assert = require("node:assert/strict");
const { test } = require("node:test");
const { By } = require("selenium-webdriver");
const createBrowser = require("./browser");
const captureFailureEvidence = require("./evidence");
const captureSuccessEvidence = require("./success-evidence");
const AdminUsersPage = require("./pages/AdminUsersPage");
const LoginPage = require("./pages/LoginPage");

const ROLE_TIMEOUT_MS = 15000;

async function loginAndReadRole() {
  const response = await fetch(
    `${process.env.API_BASE_URL}/api/auth/login`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: process.env.E2E_USER_EMAIL,
        password: process.env.E2E_USER_PASSWORD,
      }),
      signal: AbortSignal.timeout(5000),
    },
  );
  assert.equal(response.status, 200, "La cuenta temporal debe poder iniciar sesión.");
  const result = await response.json();
  return { role: result.user.rol, token: result.access_token };
}

async function waitForRole(expectedRole) {
  let result;
  const deadline = Date.now() + ROLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    result = await loginAndReadRole();
    if (result.role === expectedRole) {
      return result;
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.equal(result?.role, expectedRole);
  return result;
}

async function expectClientAdminListDenied(token) {
  const response = await fetch(`${process.env.API_BASE_URL}/api/usuarios`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(response.status, 403);
}

test("admin cambia el rol y se actualizan los permisos de la cuenta", async () => {
  let driver;
  let loginPage;
  let adminRoleScreenshot;
  try {
    driver = await createBrowser();
    loginPage = new LoginPage(driver, process.env.FRONTEND_BASE_URL);
    await loginPage.open();

    const adminLogin = await loginPage.submit(
      process.env.E2E_ADMIN_USER_EMAIL,
      process.env.E2E_ADMIN_USER_PASSWORD,
    );
    assert.equal(adminLogin, "success");

    const adminUsersPage = new AdminUsersPage(driver);
    await adminUsersPage.openFromCatalog();
    await adminUsersPage.waitForUser(process.env.E2E_USER_ID);
    assert.equal(await adminUsersPage.roleFor(process.env.E2E_USER_ID), "cliente");

    await adminUsersPage.changeRole(process.env.E2E_USER_ID, "admin");
    assert.equal(await adminUsersPage.roleFor(process.env.E2E_USER_ID), "admin");
    assert.equal(await adminUsersPage.hasLoadError(), false);
    await waitForRole("admin");
    adminRoleScreenshot = await driver.takeScreenshot();

    await adminUsersPage.logout();
    const promotedLogin = await loginPage.submit(
      process.env.E2E_USER_EMAIL,
      process.env.E2E_USER_PASSWORD,
    );
    assert.equal(promotedLogin, "success");
    assert.equal(await loginPage.currentPath(), "/catalogo");
    assert.equal(
      (await driver.findElements(By.id("menu-admin"))).length,
      1,
      "El usuario promovido debe ver el acceso de Administración.",
    );

    await adminUsersPage.openFromCatalog();
    await adminUsersPage.waitForUser(process.env.E2E_USER_ID);
    assert.equal(await adminUsersPage.roleFor(process.env.E2E_USER_ID), "admin");
    assert.equal(
      await adminUsersPage.hasLoadError(),
      false,
      "La consulta administrativa debe aceptar el rol Admin.",
    );

    await adminUsersPage.logout();
    const originalAdminLogin = await loginPage.submit(
      process.env.E2E_ADMIN_USER_EMAIL,
      process.env.E2E_ADMIN_USER_PASSWORD,
    );
    assert.equal(originalAdminLogin, "success");
    await adminUsersPage.openFromCatalog();
    await adminUsersPage.waitForUser(process.env.E2E_USER_ID);
    await adminUsersPage.changeRole(process.env.E2E_USER_ID, "cliente");
    await waitForRole("cliente");
    assert.equal(await adminUsersPage.roleFor(process.env.E2E_USER_ID), "cliente");

    await adminUsersPage.logout();
    const demotedLogin = await loginPage.submit(
      process.env.E2E_USER_EMAIL,
      process.env.E2E_USER_PASSWORD,
    );
    assert.equal(demotedLogin, "success");
    assert.equal(await loginPage.currentPath(), "/catalogo");
    assert.equal(
      (await driver.findElements(By.id("menu-admin"))).length,
      0,
      "El usuario Cliente no debe ver el acceso de Administración.",
    );

    const clientSession = await loginAndReadRole();
    assert.equal(clientSession.role, "cliente");
    await expectClientAdminListDenied(clientSession.token);
    await captureSuccessEvidence(driver, "admin-roles", adminRoleScreenshot);
  } catch (error) {
    if (driver) {
      try {
        if (loginPage) {
          await loginPage.clearCredentialFields();
        }
        await captureFailureEvidence(driver, "admin-roles");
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
