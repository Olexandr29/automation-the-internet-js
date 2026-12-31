const { until, Key } = require("selenium-webdriver");
const Reporter = require("../utils/reporter");
const getKeyName = key =>
    Object.keys(Key).find(name => Key[name] === key) ?? key;
const DEFAULT_TIMEOUT_MS = 15000;


class BasePage{
    constructor(driver) {
        this.driver = driver;
        this.wait = (condition, timeout = DEFAULT_TIMEOUT_MS) => 
            this.driver.wait(condition, timeout);
    }

    async find(locator) {
        await this.wait(until.elementLocated(locator));
        const element = await this.driver.findElement(locator);
        await this.wait(until.elementIsVisible(element));
        return element;
    }

    async findElements(locator) {
        await this.wait(until.elementLocated(locator));
        const elements = await this.driver.findElements(locator);
        return elements;
    }

    async findElementsByNumber(locator, number) {
        const elements = await this.findElements(locator);
        return elements[number - 1];
    }
    
    async click(locator, text = "") {
        const element = await this.find(locator);
        if(text) {
            await Reporter.step(`${text}`, async () => {
                await element.click()
            });
        } else {
            await element.click()
        }
        return element;
    }

    async type(locator, value = "***", field ) {
        return await Reporter.step(`Enter the value '${value}' into the ${field} field`, async () => {
        const element = await this.find(locator);
        await element.clear();
        await element.sendKeys(value);
        return element;
        });
    }

    async getText(locator) {
        const element = await this.find(locator);
        return await element.getText();
    }

    async getAmount(locator) {
        const elements = await this.findElements(locator);
        return elements.length;
    }

    async getAttributeValue(locator) {
        const webElement = await this.find(locator);
        return await webElement.getAttribute("value")
    }

    async isElementDisplayed(locator) {
        try {
            const element = await this.find(locator);
            return await element.isDisplayed();
        } catch (error) {
            console.error(`the element ${locator} is not visible`);
            return false;
        }    
    }

    async isSpecificPageLoaded(){
        return await this.driver.executeScript("return document.readyState === 'complete';");
    }
    
    async waitForUrlContains(path) {
        await this.wait(until.urlContains(path));
    }

    async pressKey(locator, specificKey, onWebelement = " ") {
        await Reporter.step(`Press ${getKeyName(specificKey)} key ${onWebelement}`, async () => {
        const element = await this.find(locator);
        await element.sendKeys(specificKey);
        });
    }

    async focusElementByTab(targetElement, maxTabs = 10) {
        const targetElementId = await targetElement.getId();
        for (let i = 0; i < maxTabs; i++) {
            await this.driver.actions().sendKeys(Key.TAB).perform();
            const activeElement = await this.driver.switchTo().activeElement();
            const activeElementId = await activeElement.getId();           
            if (activeElementId === targetElementId) {
                return;
            }
        }
            throw new Error(`Element could not be focused using Tab`);
    }

    async isElementFocused(element) {
        const focusedElement = await this.driver.switchTo().activeElement();
        return ( (await focusedElement.getId()) === (await element.getId()) );
    }

     async isElementDisplayedCorrectly(elementName, targetElement) {
        return await Reporter.step(`Observe is the '${elementName}' displayed correctly`, async () => {
            return await this.driver.executeScript("return arguments[0].complete && arguments[0].naturalWidth > 0;", targetElement);
        });
    }

    async waitUntilElementAbsent(locator) {
        return await this.wait(async driver => {
            const elements = await driver.findElements(locator);
            if (elements.length === 0) {
                return true;
            }
            try {
                return !(await elements[0].isDisplayed());
            } catch (error) {
                if (error.name === "StaleElementReferenceError") {
                    return true;
                } throw error;
            }
        })
    }

    async waitUntilElementIsEnabled(locator) {
        const element = await this.find(locator);
        await this.wait(until.elementIsEnabled(element));
        return element;
    }

    async waitUntilElementIsDisabled(locator) {
        const element = await this.find(locator);
        await this.wait(until.elementIsDisabled(element));
        return element;
    }

    async refreshPage() {
        await Reporter.step("Refresh the page", async () => {
            await this.driver.navigate().refresh()
        });
    }

     async isCorrectElementDisplayed(locator, expectedResult) {
        return (
        await this.isElementDisplayed(locator) && 
        (await this.getText(locator) === expectedResult)
        ); 
    }

    async getPseudoElementContent(locator, pseudo_element) {
        const element = await this.find(locator);
        let content = await this.driver.executeScript(
                `
                        return window.getComputedStyle(
                        arguments[0], arguments[1]
                        ).content;
                        `,
                element,
                pseudo_element
        );
        if (content !== null && content.startsWith('"')
                && content.endsWith('"')) {
            content = content.substring(1, content.length - 1);
        }
        return content;
    }

    
    



}
module.exports = BasePage