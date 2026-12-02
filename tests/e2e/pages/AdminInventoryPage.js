const { By } = require("selenium-webdriver");

const ADMIN_TIMEOUT_MS = 15000;

class AdminInventoryPage {
  constructor(driver) {
    this.driver = driver;
  }

  async openFromCatalog() {
    await this.driver.findElement(By.id("menu-admin")).click();
    await this.driver.wait(async () => {
      const panels = await this.driver.findElements(
        By.css('[data-testid="admin-panel"]'),
      );
      return panels.length > 0 && panels[0].isDisplayed();
    }, ADMIN_TIMEOUT_MS);
  }

  async createBeer({ nombre, descripcion, precio }) {
    await this.driver.findElement(By.id("beer-nombre")).sendKeys(nombre);
    await this.driver
      .findElement(By.id("beer-descripcion"))
      .sendKeys(descripcion);
    await this.driver.findElement(By.id("beer-precio")).sendKeys(String(precio));
    await this.driver.findElement(By.id("beer-submit")).click();

    await this.driver.wait(async () => {
      const inventory = await this.driver.findElement(
        By.css('[data-testid="admin-inventario"]'),
      );
      return (await inventory.getText()).includes(nombre);
    }, ADMIN_TIMEOUT_MS);

    return this.driver
      .findElement(By.css('[data-testid="admin-inventario"]'))
      .getText();
  }
}

module.exports = AdminInventoryPage;
