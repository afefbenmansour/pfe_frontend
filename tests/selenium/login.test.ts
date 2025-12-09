import { Builder, By, until, WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";

async function testLogin() {
    const options = new chrome.Options();
    options.addArguments("--start-maximized"); // Chrome visible et maximisé

    const driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    try {
        await driver.get("http://localhost:3001/client/auth/SignIn");

        const emailInput = await driver.wait(until.elementLocated(By.id("email")), 10000);
        const passwordInput = await driver.wait(until.elementLocated(By.id("password")), 10000);
        const button = await driver.wait(until.elementLocated(By.css("button[type='submit']")), 10000);
        await emailInput.sendKeys("admin@example.com");
        await passwordInput.sendKeys("12345678");
        await button.click();

        await driver.wait(until.elementLocated(By.xpath("//*[contains(text(),'Bienvenue')]")), 10000);

        console.log("✅ Test réussi !");
    } catch (error) {
        console.error("❌ Test échoué :", error);
    } finally {
        // laisse ouvert pour vérifier le test
        // await driver.quit();
    }
}

testLogin();
