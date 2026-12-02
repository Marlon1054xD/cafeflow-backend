const { By } = require("selenium-webdriver");
const { Select } = require("selenium-webdriver/lib/select");

const ADMIN_TIMEOUT_MS = 15000;

class AdminUsersPage {
  constructor(driver) {
    this.driver = driver;
  }

  async openFromCatalog() {
    await this.driver.wait(async () => {
      const links = await this.driver.findElements(By.id("menu-admin"));
      return links.length === 1 && (await links[0].isDisplayed());
    }, ADMIN_TIMEOUT_MS);
    await this.driver.findElement(By.id("menu-admin")).click();
    await this.driver.wait(async () => {
      const panels = await this.driver.findElements(
        By.css('[data-testid="admin-panel"]'),
      );
      return panels.length > 0 && panels[0].isDisplayed();
    }, ADMIN_TIMEOUT_MS);
  }

  async waitForUser(userId) {
    await this.driver.wait(async () => {
      const roles = await this.driver.findElements(
        By.id(`user-rol-${userId}`),
      );
      return roles.length === 1 && roles[0].isDisplayed();
    }, ADMIN_TIMEOUT_MS);
  }

  async roleFor(userId) {
    const roleSelect = this.driver.findElement(By.id(`user-rol-${userId}`));
    const selectedOption = await new Select(roleSelect).getFirstSelectedOption();
    return selectedOption.getAttribute("value");
  }

  async changeRole(userId, role) {
    const roleSelect = this.driver.findElement(By.id(`user-rol-${userId}`));
    await new Select(roleSelect).selectByValue(role);
    await this.driver.wait(async () => {
      return (await this.roleFor(userId)) === role;
    }, ADMIN_TIMEOUT_MS);
  }

  async hasLoadError() {
    const errors = await this.driver.findElements(
      By.css('[data-testid="admin-error"]'),
    );
    for (const error of errors) {
      if (await error.isDisplayed()) {
        return true;
      }
    }
    return false;
  }

  async logout() {
    const currentPath = new URL(await this.driver.getCurrentUrl()).pathname;
    if (currentPath === "/admin") {
      await this.driver.findElement(By.id("admin-volver")).click();
      await this.waitForPath("/catalogo");
    }

    await this.driver.findElement(By.id("menu-mi-perfil")).click();
    await this.waitForPath("/perfil");
    await this.driver.wait(async () => {
      const buttons = await this.driver.findElements(
        By.id("perfil-cerrar-sesion"),
      );
      return buttons.length === 1 && (await buttons[0].isDisplayed());
    }, ADMIN_TIMEOUT_MS);
    await this.driver.findElement(By.id("perfil-cerrar-sesion")).click();
    await this.waitForPath("/login");
  }

  async waitForPath(expectedPath) {
    await this.driver.wait(async () => {
      return new URL(await this.driver.getCurrentUrl()).pathname === expectedPath;
    }, ADMIN_TIMEOUT_MS);
  }
}

module.exports = AdminUsersPage;
