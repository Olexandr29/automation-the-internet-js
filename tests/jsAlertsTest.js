const HomePage = require('../pages/homePage');
const {createDriver, closeDriver } = require('./testSetup');
const JavaScriptAlertsPage = require('../pages/jsAlertsPage');
const JavaScriptAlertsData = require('../testData/jsAlertsData');
const assert = require('assert');
const { verifyFooter } = require('../tests/helpers/footerAssertions');
const {BASE_URL} = require('../config/testConfig');

describe(" JavaScript Alert test suite", function() {
    let driver;
    let homePage;
    /**@type {JavaScriptAlertsPage} */
    let javaScriptAlertsPage;

beforeEach(async function() {
    driver = await createDriver();
    homePage = new HomePage(driver);
    javaScriptAlertsPage = await homePage.openJavaScriptAlertsPage();
console.log("javaScriptAlertsPage:", javaScriptAlertsPage);
console.log("waitUntilPopupAppears:", javaScriptAlertsPage?.waitUntilPopupAppears);
});

afterEach(async function() {
    console.log("Current test:", this.currentTest);
console.log("Test state:", this.currentTest?.state);
console.log("Test title:", this.currentTest?.title);
    await closeDriver(driver, this.currentTest);
});

it("TC47 - Verify JavaScript Alerts initial page content", async function() {
    assert.strictEqual(await driver.getCurrentUrl(), JavaScriptAlertsData.URL, "The URL is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isSpecificPageLoaded(), true, "The page is not completely loaded");
    
    // assert.strictEqual(await javaScriptAlertsPage.isCorrectHeaderDisplayed(JavaScriptAlertsData.HEADER), true, "The header is not correctly displayed");
    // assert.strictEqual(await javaScriptAlertsPage.isHeaderLinkCorrect(JavaScriptAlertsData.HEADER_BEFORE_PART, BASE_URL), true, "The header link is not correct");
    // assert.strictEqual(await javaScriptAlertsPage.isHeaderTextCorrect(JavaScriptAlertsData.HEADER_AFTER_PART), true, "The header text is not correct");
    
    assert.strictEqual(await javaScriptAlertsPage.isH3headingDisplayed(JavaScriptAlertsData.HEADING_H3), true, `The page H3 heading '${JavaScriptAlertsData.HEADING_H3}' is not displayed`);
    assert.strictEqual(await javaScriptAlertsPage.isParagraphDisplayed(JavaScriptAlertsData.PARAGRAPH), true, "The content of the paragraph is not correct");
    assert.strictEqual(await javaScriptAlertsPage.getButtonsAmount(), JavaScriptAlertsData.BUTTONS_AMOUNT, "The buttons amount is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectAlertBtnDisplayed(JavaScriptAlertsData.ALERT_BTN_TITLE), true, "The alert button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectConfirmBtnDisplayed(JavaScriptAlertsData.CONFIRM_BTN_TITLE), true, "The confirm button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectPromptBtnDisplayed(JavaScriptAlertsData.PROMPT_BTN_TITLE), true, "The prompt button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isH4headingDisplayed(JavaScriptAlertsData.HEADING_H4), true, `The page H4 heading '${JavaScriptAlertsData.HEADING_H4}' is not displayed`);
    await verifyFooter(javaScriptAlertsPage.footer);
});

it.only("TC48 - Verify JS Alert", async function() {
    await javaScriptAlertsPage.clickOnAlertButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    let alert = await driver.switchTo().alert();
    assert.strictEqual(await alert.getText(), JavaScriptAlertsData.ALERT_POPUP_TEXT, "The alert pop-up text is wrong");

    await alert.accept();
        assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.ALERT_RESULT, "The alert result message is wrong");
});

});