const HomePage = require('../pages/homePage');
const { createDriver, closeDriver } = require('./testSetup');
const BrokenImagesPage = require('../pages/brokenImagesPage');
const assert = require('assert');
const Reporter = require('../utils/reporter');
const {allure} = require('allure-mocha/runtime');
const jsonAssertion = require('soft-assert');
const BrokenImagesData = require('../testData/brokenImagesData');
const { verifyFooter } = require('../tests/helpers/footerAssertions');


describe("[Regression] Broken Images test suite", function () {
    let driver;
    let homePage, brokenImagesPage;

beforeEach(async function() {
    await allure.feature("Broken Images");
    driver = await createDriver();
    homePage = new HomePage(driver);
    await Reporter.step("Open Broken Images page", async () => {
    brokenImagesPage = await homePage.openBrokenImagesPage();
    });
});

afterEach(async function() {
    await closeDriver(driver, this.currentTest);
});

it.only("TC36 - Verify page content", async function() {
    assert.strictEqual(await driver.getCurrentUrl(), BrokenImagesData.URL, `The URL is not ${BrokenImagesData.URL}`);
    assert.strictEqual(await brokenImagesPage.isBrokenImagesPageLoaded(), true, "The document.readyState is not complete");
    assert.strictEqual(await brokenImagesPage.isHeaderDisplayed(), false, `The ${BrokenImagesData.HEADER} header is not displayed`);
        // assert.strictEqual(await brokenImagesPage.isHeaderDisplayed(), true, `The ${BrokenImagesData.HEADER} header is not displayed`);

    assert.strictEqual(await brokenImagesPage.getImagesAmount(), BrokenImagesData.IMG_AMOUNT, `The amount of 'img' files are not equal ${BrokenImagesData.IMG_AMOUNT}`);
    await verifyFooter(brokenImagesPage.footer);
});

it("TC37 - Verify image loading", async function() {
    jsonAssertion.softAssert(await brokenImagesPage.isImgDisplayedCorrectly(1), false, "The first image should be intentionally broken");
    jsonAssertion.softAssert(await brokenImagesPage.isImgDisplayedCorrectly(2), false, "The second image should be intentionally broken");
    jsonAssertion.softAssert(await brokenImagesPage.isImgDisplayedCorrectly(3), true, "The third image is not displayed correctly, the broken image indicator/missing image placeholder is displayed.");
    jsonAssertion.softAssertAll();
});

});