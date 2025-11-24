const { test, expect } = require("@playwright/test");
const LoginAction = require("../pages/loginPage/loginAction");
const SignupActions = require("../pages/signupPage/signupAction");
const loginData = require("../data/loginData.json");
const { Sign } = require("crypto");

test("Valid Login Test", async ({ page }) => {
  const login = new LoginAction(page);

  await page.goto('https://automationexercise.com/login');
  await login.clickOnProfileIcon();
  await login.enterEmail(loginData.validUser.email);
  await login.enterPassword(loginData.validUser.password);
  await login.clickOnSubmitButton();
  await login.logedinUserName();
  await page.screenshot({ path: 'screenshots/login_success.png', fullPage: true });
});

test("InValid Login Test", async ({ page }) => {
  const login = new LoginAction(page);

  await page.goto('https://automationexercise.com/login');
  await login.clickOnProfileIcon();
  await login.enterEmail(loginData.invalidUser.email);
  await login.enterPassword(loginData.invalidUser.password);
  await login.clickOnSubmitButton();
});
test("Logout User", async ({ page }) => {
  const login = new LoginAction(page);

  await page.goto('https://automationexercise.com/login');
  await login.clickOnProfileIcon();
  await login.enterEmail(loginData.validUser.email);
  await login.enterPassword(loginData.validUser.password);
  await login.clickOnSubmitButton();
  await login.logedinUserName();
  await page.screenshot({ path: 'screenshots/login_success.png', fullPage: true });
  await login.clickOnLogout();
});