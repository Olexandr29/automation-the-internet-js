const {BASE_URL} = require('../config/testConfig');

const JavaScriptAlertsData = {
    URL : `${BASE_URL}javascript_alerts`,
    HEADER : "The Internet powered by Sauce Labs",
    HEADER_BEFORE_PART : "The Internet",
    HEADER_AFTER_PART : "powered by Sauce Labs",
    HEADING_H3 : "JavaScript Alerts",
    PARAGRAPH : "Here are some examples of different JavaScript alerts which can be troublesome for automation",
    BUTTONS_AMOUNT : 3,
    ALERT_BTN_TITLE : "Click for JS Alert",
    CONFIRM_BTN_TITLE : "Click for JS Confirm",
    PROMPT_BTN_TITLE : "Click for JS Prompt",
    HEADING_H4 : "Result:",
    ALERT_POPUP_TEXT : "I am a JS Alert",
    CONFIRM_POPUP_TEXT : "I am a JS Confirm",
    PROMPT_POPUP_TEXT : "I am a JS prompt",
    ALERT_RESULT : "You successfully clicked an alert",
    CONFIRM_POSITIVE_RESULT : "You clicked: Ok",
    CONFIRM_NEGATIVE_RESULT : "You clicked: Cancel",
    INPUT_TEXT_MIXED_CASE : "Hello",
    PROMPT_RESULT_PART1 : "You entered: ",
    PROMPT_RESULT_NULL : "You entered: null"



}

module.exports = JavaScriptAlertsData;