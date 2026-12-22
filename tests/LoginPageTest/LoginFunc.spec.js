// import { test, expect } from "@playwright/test";
import { test, expect } from "../../fixtures/loginPageFixture.js"
import LoginPage from "../../pages/LoginPage.js"
import { ROUTES, TITLES } from "../../utils/constants.js"
import testData1 from "../../utils/testData.json";
// import testData from "../utils/testData.json"
import logger from "../../utils/logger.js";



test('Login Functionality Test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    // Fill in the username and password fields
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");

    // Click the login button
    await page.click('#login-button');

    // Assert that the user is redirected to the dashboard
    await expect(page).toHaveURL(ROUTES.INVENTRY);

});


test('Login Functionality with POM', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

});

test('Login Functionality with POM 1', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.title')).toHaveText(TITLES.PRODCUTS);
    // logger.info(`Opended login Page ${loginPage.page.url()}`)

});



// test('Login Functionality with POM 3', async ({ page, loginPage }) => {
//     // const loginPage = new LoginPage(page);
//     await loginPage.open();

//     //passHardcoded
//     await loginPage.login('standard_user', 'secret_sauce');

//     //PassfromJson 
//     // await loginPage.login(testData.userLogin1, testData.password1);
//     // await console.log(`Login user is ${testData.userLogin1} and password is ${testData.password1}`);

//     // pass following from terminal 
//     // $env:PASSWORD = "secret_sauce";
//     // $env:USER = "performance_glitch_user";
//     // npx playwright test --headed
//     let user = process.env.USER;
//     let password = process.env.PASSWORD;
//     // await console.log(`Login user is ${user} and password is ${password}`);
//     await loginPage.login(user, password);
// });

test('Fixture', async ({ loginPage }) => {
    loginPage.open();
    await loginPage.login(testData1.userLogin1, testData1.password1);
    logger.info(`Loggin successfully with use ${testData1.userLogin1} and ${testData1.password1}`)
})