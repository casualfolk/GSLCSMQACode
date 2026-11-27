import assert from "node:assert";
import { Builder, Browser, WebDriver, By, until, WebElement } from "selenium-webdriver";


async function login(driver: WebDriver, username: string, password: string) {
    await driver.get("https://www.saucedemo.com/");
    await driver.sleep(2000);

    const usernameField = await driver.findElement(By.id("user-name"));
    await usernameField.sendKeys(username);

    const passwordField = await driver.findElement(By.id("password"));
    await passwordField.sendKeys(password);
    await driver.sleep(1500);

    const loginButton = await driver.findElement(By.id("login-button"));
    await loginButton.click();
}

async function scenarioOne(driver: WebDriver) {
    try {
        await login(driver, "standard_user", "secret_sauce");
        await driver.wait(until.urlContains("inventory.html"), 5000);
        console.log("Login Successful");
        await driver.sleep(3000);

        const addToCartButton = await driver.wait(until.elementLocated(By.id("add-to-cart-sauce-labs-backpack")), 5000);
        await addToCartButton.click();
        console.log("Product Added to Cart");
        await driver.sleep(3000);

        const cartBadge = await driver.wait(until.elementLocated(By.className("shopping_cart_badge")), 5000);
        const cartQuantity = await cartBadge.getText();
        assert.strictEqual(cartQuantity, "1", "Wrong Cart Quantity");
        console.log("Cart Quantity Validation Passed");
        await driver.sleep(2000);

        const cartButton = await driver.findElement(By.className("shopping_cart_link"));
        await cartButton.click();
        await driver.wait(until.urlContains("cart.html"), 5000);
        await driver.sleep(3000);

        const cartItem = await driver.wait(until.elementLocated(By.className("inventory_item_name")), 5000);
        const itemName = await cartItem.getText();
        assert.strictEqual(itemName, "Sauce Labs Backpack", "Wrong Product in Cart");
        console.log("Cart Content Validation Passed");

    } catch (error) {
        console.log("Error:", error);
        throw error;
    }
}

async function main() {
    const driver = await new Builder()
        .forBrowser("chrome")
        .build();

    try {
        await scenarioOne(driver);

        console.log("\n========== TEST RESULT ==========");
        console.log("ADD TO CART SCENARIO: PASSED");

    } catch (error) {
        console.log("\n========== TEST RESULT ==========");
        console.log("ADD TO CART SCENARIO: FAILED");

        process.exitCode = 1;

    } finally {
        await driver.sleep(5000);
        await driver.quit();
    }
}

main();