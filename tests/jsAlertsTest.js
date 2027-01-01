const HomePage = require('../pages/homePage');
const {createDriver, closeDriver } = require('./testSetup');
const JavaScriptAlertsPage = require('../pages/jsAlertsPage');
const JavaScriptAlertsData = require('../testData/jsAlertsData');
const assert = require('assert');
const { verifyFooter } = require('../tests/helpers/footerAssertions');
const {BASE_URL} = require('../config/testConfig');
const Reporter = require('../utils/reporter');
const {allure} = require('allure-mocha/runtime');
const jsonAssertion = require('soft-assert');

describe.only("JavaScript Alert test suite", function() {
    let driver;
    let homePage;
    /**@type {JavaScriptAlertsPage} */
    let javaScriptAlertsPage;

beforeEach(async function() {
    await allure.feature("JavaScript Alert");
    driver = await createDriver();
    homePage = new HomePage(driver);
    await Reporter.step("Open JavaScript Alert page", async () => {
    javaScriptAlertsPage = await homePage.openJavaScriptAlertsPage();
    });
});

afterEach(async function() {
    await closeDriver(driver, this.currentTest);
});

it("TC47 - Verify JavaScript Alerts initial page content", async function() {
    assert.strictEqual(await driver.getCurrentUrl(), JavaScriptAlertsData.URL, "The URL is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isSpecificPageLoaded(), true, "The page is not completely loaded");
    await Reporter.step(`Observe the header visibility`, async () => {
    assert.strictEqual(await javaScriptAlertsPage.isCorrectHeaderDisplayed(JavaScriptAlertsData.HEADER), true, "The header is not correctly displayed");
    });
    await Reporter.step("Observe the page header consists of the link and the text", async () => {
    assert.strictEqual(await javaScriptAlertsPage.isHeaderLinkCorrect(JavaScriptAlertsData.HEADER_BEFORE_PART, BASE_URL), true, "The header link is not correct");
    assert.strictEqual(await javaScriptAlertsPage.isHeaderTextCorrect(JavaScriptAlertsData.HEADER_AFTER_PART), true, "The header text is not correct");
    });
    await Reporter.step(`Observe the H3 heading visibility`, async () => {
    assert.strictEqual(await javaScriptAlertsPage.isH3headingDisplayed(JavaScriptAlertsData.HEADING_H3), true, `The page H3 heading '${JavaScriptAlertsData.HEADING_H3}' is not displayed`);
    });
    await Reporter.step(`Observe the Text description visibility`, async () => {
    assert.strictEqual(await javaScriptAlertsPage.isParagraphDisplayed(JavaScriptAlertsData.PARAGRAPH), true, "The content of the paragraph is not correct");
    });
    await Reporter.step(`Observe the Buttons Alert, Confirm and Prompt are visible`, async () => {
    assert.strictEqual(await javaScriptAlertsPage.getButtonsAmount(), JavaScriptAlertsData.BUTTONS_AMOUNT, "The buttons amount is wrong");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectAlertBtnDisplayed(JavaScriptAlertsData.ALERT_BTN_TITLE), true, "The alert button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectConfirmBtnDisplayed(JavaScriptAlertsData.CONFIRM_BTN_TITLE), true, "The confirm button is not correctly displayed");
    assert.strictEqual(await javaScriptAlertsPage.isCorrectPromptBtnDisplayed(JavaScriptAlertsData.PROMPT_BTN_TITLE), true, "The prompt button is not correctly displayed");
    });
    await Reporter.step(`Observe the H4 heading visibility`, async () => {
    assert.strictEqual(await javaScriptAlertsPage.isH4headingDisplayed(JavaScriptAlertsData.HEADING_H4), true, `The page H4 heading '${JavaScriptAlertsData.HEADING_H4}' is not displayed`);
    });
    await verifyFooter(javaScriptAlertsPage.footer);
});

it("TC48 - Verify JS Alert", async function() {
    await javaScriptAlertsPage.clickOnAlertButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const alert = await driver.switchTo().alert();
    assert.strictEqual(await alert.getText(), JavaScriptAlertsData.ALERT_POPUP_TEXT, "The alert pop-up text is wrong");
    await Reporter.step(`Click on Ok button`, async () => {
    await alert.accept();
    });
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.ALERT_RESULT, "The alert result message is wrong");
});

it("TC49 - Verify JS Confirm", async function() {
    await javaScriptAlertsPage.clickOnConfirmtButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const confirm = await driver.switchTo().alert();
    assert.strictEqual(await confirm.getText(), JavaScriptAlertsData.CONFIRM_POPUP_TEXT, "The confirm pop-up text is wrong");
    await Reporter.step(`Click on Ok button`, async () => {
    await confirm.accept();
    });
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.CONFIRM_POSITIVE_RESULT, "The confirm ok result message is wrong");

    await javaScriptAlertsPage.clickOnConfirmtButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    assert.strictEqual(await confirm.getText(), JavaScriptAlertsData.CONFIRM_POPUP_TEXT, "The confirm pop-up text is wrong");
    await Reporter.step(`Click on Cancel button`, async () => {
    await confirm.dismiss();
    });
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.CONFIRM_NEGATIVE_RESULT, "The confirm Cancel result message is wrong");
});

it("TC50 - Verify JS Prompt", async function() {
    await javaScriptAlertsPage.clickOnPromptButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    const prompt = await driver.switchTo().alert();
    assert.strictEqual(await prompt.getText(), JavaScriptAlertsData.PROMPT_POPUP_TEXT, "The prompt pop-up text is wrong");
    
    await Reporter.step(`Enter the value to the input field`, async () => {
    await prompt.sendKeys(JavaScriptAlertsData.INPUT_TEXT_MIXED_CASE);
    });
    await Reporter.step(`Click on Ok button`, async () => {
    await prompt.accept();
    });
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.PROMPT_RESULT_PART1+JavaScriptAlertsData.INPUT_TEXT_MIXED_CASE, "The prompt result message is wrong");

    await javaScriptAlertsPage.clickOnPromptButton();
    await javaScriptAlertsPage.waitUntilPopupAppears();
    assert.strictEqual(await prompt.getText(), JavaScriptAlertsData.PROMPT_POPUP_TEXT, "The prompt pop-up text is wrong");

    await Reporter.step(`Click on Cancel button`, async () => {
    await prompt.dismiss();
    });
    assert.strictEqual(await javaScriptAlertsPage.getResultMsg(), JavaScriptAlertsData.PROMPT_RESULT_NULL, "The prompt result message is wrong");
});



});