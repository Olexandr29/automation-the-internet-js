const { By } = require("selenium-webdriver");
const LoginPage = require("../pages/loginPage");
const BasePage = require('../pages/basePage');
const DropdownPage = require('../pages/dropdownPage');
const CheckboxPage = require('../pages/checkboxPage')
const BrokenImagesPage = require('./brokenImagesPage');
const DynamicControlsPage = require('./dynamicControlsPage');
const JavaScriptAlertsPage = require("./jsAlertsPage");

class HomePage extends BasePage {

    constructor(driver){
        super(driver);
        this.locators = {
        loginPageLink : By.linkText("Form Authentication"),
        dropdownPageLink: By.linkText("Dropdown"),
        checkboxPageLink: By.linkText("Checkboxes"),
        brokenImagesPageLink: By.linkText("Broken Images"),
        dynamicControlsLink : By.linkText("Dynamic Controls"),
        jsAlertsLink : By.linkText("JavaScript Alerts")
    }

    }

    async openLoginPage() {
        await this.click(this.locators.loginPageLink);
        return new LoginPage(this.driver);
    }

    async openDropdownPage() {
        await this.click(this.locators.dropdownPageLink);
        return new DropdownPage(this.driver)
    }

    async isDropdownLinkVisible() {
        return await this.isElementDisplayed(this.locators.dropdownPageLink);
    }

    async openCheckboxPage() {
        await this.click(this.locators.checkboxPageLink);
        return new CheckboxPage(this.driver)
    }

    async openBrokenImagesPage() {
        await this.click(this.locators.brokenImagesPageLink);
        return new BrokenImagesPage(this.driver)
    }

    async openDynamicControlsPage() {
        await this.click(this.locators.dynamicControlsLink);
        return new DynamicControlsPage(this.driver)
    }

    async openJavaScriptAlertsPage() {
        // console.log("1. Before click");
        await this.click(this.locators.jsAlertsLink)
        // console.log("2. After click");
        const page = new JavaScriptAlertsPage(this.driver)
        // console.log("3. After creating JavaScriptAlertsPage");
        return page;
    }

}

module.exports = HomePage