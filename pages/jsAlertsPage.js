const BasePage = require("./basePage");
const FooterComponent = require("./components/footerComponent");
const { By, WebDriver, until } = require('selenium-webdriver');

class JavaScriptAlertsPage extends BasePage {
    constructor(driver) {
    // console.log("A. Before super()");
    super(driver);
    // console.log("B. After super()");

    // console.log("C. Before FooterComponent()");
    this.footer = new FooterComponent(driver);
    // console.log("D. After FooterComponent()");

    // console.log("E. Before locators");

    this.locators = {
        header: By.css("a.home-link"),
        headingH3: By.xpath("//div[@class='example']//h3"),
        paragraph: By.tagName("p"),
        buttons: By.tagName("button"),
        alertBtn: By.xpath("//button[text()='Click for JS Alert']"),
        confirmBtn: By.xpath("//button[text()='Click for JS Confirm']"),
        promptBtn: By.xpath("//button[text()='Click for JS Prompt']"),
        headingH4: By.tagName("h4")
    };

    // console.log("F. After locators");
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
        const before = await this.getPseudoElementContent(this.locators.header, "::before");
        const after = await this.getPseudoElementContent(this.locators.header, "::after");
        const full = before + " " + after;
         console.log("HEADER BEFORE:", before);
    console.log("HEADER AFTER:", after);
    console.log("HEADER FULL:", full);
        return full;
    }

    async isCorrectHeaderDisplayed(expectedHeader) {
    //     return await this.isElementDisplayed(this.locators.header) &&
    //            await this.getFullHeader() == expectedHeader;
    // }
    const isDisplayed = await this.isElementDisplayed(this.locators.header);
    const actualHeader = await this.getFullHeader();

    console.log("EXPECTED HEADER:", expectedHeader);
    console.log("ACTUAL HEADER:", actualHeader);
    console.log("HEADER COMPARISON:", actualHeader === expectedHeader);

    return isDisplayed && actualHeader === expectedHeader;
}

    async isHeaderLinkCorrect(expectedHeaderLink, expectedLinkUrl) {
        const before = await this.getPseudoElementContent(this.locators.header, "::before");
        const element = await this.find(this.locators.header);
        console.log("before=", before);
                console.log("element=", element);
                console.log("expectedHeaderLink=", expectedHeaderLink);
                console.log("await element.getTagName()=", await element.getTagName());
                console.log("await element.getAttribute('href')=", await element.getAttribute("href"));
                console.log("expectedLinkUrl=", expectedLinkUrl);


        return before == expectedHeaderLink && await element.getTagName() == "a"
                && await element.getAttribute("href") == expectedLinkUrl;
    }

    async isHeaderTextCorrect(expectedHeaderText) {
        const after = await this.getPseudoElementContent(this.locators.header, "::after");
        return after == expectedHeaderText;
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