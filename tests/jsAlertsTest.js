const HomePage = require('../pages/homePage');
const {createDriver, closeDriver } = require('./testSetup');
const JavaScriptAlertsPage = require('../pages/jsAlertsPage');
const JavaScriptAlertsData = require('../testData/jsAlertsData');
const assert = require('assert');
const { verifyFooter } = require('../tests/helpers/footerAssertions');
const {BASE_URL} = require('../config/testConfig');
const BrokenImagesPage = require('../pages/brokenImagesPage');
const Reporter = require('../utils/reporter');
const {allure} = require('allure-mocha/runtime');
const jsonAssertion = require('soft-assert');
const BrokenImagesData = require('../testData/brokenImagesData');

describe(" JavaScript Alert test suite", function() {
    let driver;
    let homePage;
    /**@type {JavaScriptAlertsPage} */
    let javaScriptAlertsPage;

beforeEach(async function() {
    // console.log("BEFORE driver = await createDriver();");
    driver = await createDriver();
    // console.log("AFTER driver = await createDriver();");

    // console.log("BEFORE homePage = new HomePage(driver);");
    homePage = new HomePage(driver);
    // console.log("AFTER homePage = new HomePage(driver);");

    // console.log("BEFORE javaScriptAlertsPage = await homePage.openJavaScriptAlertsPage();");
    javaScriptAlertsPage = await homePage.openJavaScriptAlertsPage();
    // console.log("AFTER javaScriptAlertsPage = await homePage.openJavaScriptAlertsPage();");

// console.log("javaScriptAlertsPage:", javaScriptAlertsPage);
// console.log("waitUntilPopupAppears:", javaScriptAlertsPage?.waitUntilPopupAppears);
});

afterEach(async function() {
// console.log("Current test:", this.currentTest);
// console.log("Test state:", this.currentTest?.state);
// console.log("Test title:", this.currentTest?.title);
    await closeDriver(driver, this.currentTest);
});

it.only("TC47 - Verify JavaScript Alerts initial page content", async function() {
    assert.strictEqual(await driver.getCurrentUrl(), JavaScriptAlertsData.URL, "The URL is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isSpecificPageLoaded(), true, "The page is not completely loaded");
    
const headers = await driver.findElements(javaScriptAlertsPage.locators.header);

console.log("Headers amount:", headers.length);

for (const header of headers) {
    console.log("Displayed:", await header.isDisplayed());
    console.log("Text:", await header.getText());
    console.log("HTML:", await header.getAttribute("outerHTML"));
}

    assert.strictEqual(await javaScriptAlertsPage.isCorrectHeaderDisplayed(JavaScriptAlertsData.HEADER), true, "The header is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isHeaderLinkCorrect(JavaScriptAlertsData.HEADER_BEFORE_PART, BASE_URL), true, "The header link is not correct");
    assert.strictEqual(await javaScriptAlertsPage.isHeaderTextCorrect(JavaScriptAlertsData.HEADER_AFTER_PART), true, "The header text is not correct");
    
    assert.strictEqual(await javaScriptAlertsPage.isH3headingDisplayed(JavaScriptAlertsData.HEADING_H3), true, `The page H3 heading '${JavaScriptAlertsData.HEADING_H3}' is not displayed`);
    assert.strictEqual(await javaScriptAlertsPage.isParagraphDisplayed(JavaScriptAlertsData.PARAGRAPH), true, "The content of the paragraph is not correct");
    assert.strictEqual(await javaScriptAlertsPage.getButtonsAmount(), JavaScriptAlertsData.BUTTONS_AMOUNT, "The buttons amount is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectAlertBtnDisplayed(JavaScriptAlertsData.ALERT_BTN_TITLE), true, "The alert button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectConfirmBtnDisplayed(JavaScriptAlertsData.CONFIRM_BTN_TITLE), true, "The confirm button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectPromptBtnDisplayed(JavaScriptAlertsData.PROMPT_BTN_TITLE), true, "The prompt button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isH4headingDisplayed(JavaScriptAlertsData.HEADING_H4), true, `The page H4 heading '${JavaScriptAlertsData.HEADING_H4}' is not displayed`);
    await verifyFooter(javaScriptAlertsPage.footer);
});

it("TC48 - Verify JS Alert", async function() {
    await javaScriptAlertsPage.clickOnAlertButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const alert = await driver.switchTo().alert();
    assert.strictEqual(await alert.getText(), JavaScriptAlertsData.ALERT_POPUP_TEXT, "The alert pop-up text is wrong");

    await alert.accept();
        assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.ALERT_RESULT, "The alert result message is wrong");
});

it("TC49 - Verify JS Confirm", async function() {
    await javaScriptAlertsPage.clickOnConfirmtButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const confirm = await driver.switchTo().alert();
    assert.strictEqual(await confirm.getText(), JavaScriptAlertsData.CONFIRM_POPUP_TEXT, "The confirm pop-up text is wrong");

    await confirm.accept();
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.CONFIRM_POSITIVE_RESULT, "The confirm ok result message is wrong");

    await javaScriptAlertsPage.clickOnConfirmtButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    assert.strictEqual(await confirm.getText(), JavaScriptAlertsData.CONFIRM_POPUP_TEXT, "The confirm pop-up text is wrong");

    await confirm.dismiss();
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.CONFIRM_NEGATIVE_RESULT, "The confirm Cancel result message is wrong");
});

it("TC50 - Verify JS Prompt", async function() {
    await javaScriptAlertsPage.clickOnPromptButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const prompt = await driver.switchTo().alert();
    assert.strictEqual(await prompt.getText(), JavaScriptAlertsData.PROMPT_POPUP_TEXT, "The prompt pop-up text is wrong");

    prompt.sendKeys(JavaScriptAlertsData.INPUT_TEXT_MIXED_CASE);

    prompt.accept();
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.PROMPT_RESULT_PART1+JavaScriptAlertsData.INPUT_TEXT_MIXED_CASE, "The prompt result message is wrong");

    await javaScriptAlertsPage.clickOnPromptButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    assert.strictEqual(await prompt.getText(), JavaScriptAlertsData.PROMPT_POPUP_TEXT, "The prompt pop-up text is wrong");

    prompt.dismiss();
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.PROMPT_RESULT_NULL, "The prompt result message is wrong");
});



});