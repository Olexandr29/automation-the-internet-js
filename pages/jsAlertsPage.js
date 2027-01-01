const BasePage = require("./basePage");
const FooterComponent = require("./components/footerComponent");
const { By, WebDriver, until } = require('selenium-webdriver');

class JavaScriptAlertsPage extends BasePage {
    constructor(driver) {
        super(driver);

        this.footer = new FooterComponent(driver);

        this.locators = {
            header : By.cssSelector("a.home-link"),
            headingH3 : By.xpath("//div[@class='example']//h3"),
            paragraph : By.tagName("p"),
            buttons : By.tagName("button"),
            alertBtn : By.xpath("//button[text()='Click for JS Alert']"),
            confirmBtn : By.xpath("//button[text()='Click for JS Confirm']"),
            promptBtn : By.xpath("//button[text()='Click for JS Prompt']"),
            headingH4 : By.tagName("h4")


        }
    }

     async isH3headingDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.headingH3, expectedResult);
    }

     async isParagraphDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.paragraph, expectedResult);
    }

    async getButtonsAmount() {
        return this.getAmount(this.locators.buttons);
    }

    async isCorrectAlertBtnDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.alertBtn, expectedResult);
    }

    async isCorrectConfirmBtnDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.confirmBtn, expectedResult);
    }

     async isCorrectPromptBtnDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.promptBtn, expectedResult);
    }

     async isH4headingDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.headingH4, expectedResult);
    }


     async getFullHeader() {
        const before = this.getPseudoElementContent(this.locators.header, "::before");
        const after = this.getPseudoElementContent(this.locators.header, "::after");
        const full = before + " " + after;
        console.log("full =" + full);
        return full;
    }

    async isCorrectHeaderDisplayed(expectedHeader) {
        return this.isVisible(this.locators.header, "Header") &&
                expectedHeader.equals(getFullHeader());
    }

    async isHeaderLinkCorrect(expectedHeaderLink, expectedLinkUrl) {
        const before = this.getPseudoElementContent(this.locators.header, "::before");
        const element = this.find(this.locators.header);
        return expectedHeaderLink.equals(before) && "a".equals(element.getTagName())
                && expectedLinkUrl.equals(element.getAttribute("href"));
    }

    async isHeaderTextCorrect(expectedHeaderText) {
        const after = this.getPseudoElementContent(this.locators.header, "::after");
        return expectedHeaderText.equals(after);
    }

    async clickOnAlertButton() {
        return await this.click(this.locators.alertBtn, "Click on Alert button");
    }

    async clickOnConfirmtButton() {
        return await this.click(this.locators.confirmBtn, "Click on Confirm button");
    }

    async clickOnPromptButton() {
        return await this.click(this.locators.promptBtn, "Click on Prompt button");
    }


    async waitUntilPopupAppears() {
        const alert = await this.driver.wait(until.alertIsPresent(), 2000);
        return alert;
    }

    async getResultMsg() {
        return await this.getText(this.locators.headingH4);
    }


}

module.exports = JavaScriptAlertsPage;