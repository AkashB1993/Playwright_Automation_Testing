// export class loginPageFixture {

// }

import env from "../config/env.config.js"
import { test as base, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage.js"



// const test = base.extend({
//     loginPage: async ({ page }, use) => {
//         const loginPage = new LoginPage(page);
//         await use(loginPage);
//     },
// })

const test = base.extend({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    /**
      * Auto-login fixture.
      * Logs in as the standard user and lands on the inventory page.
      * Use this in tests that require an authenticated state.
      */
    loggedInPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.login(env.users.standard, env.password);
        await page.waitForURL(/inventory/);
        await use(page);
    }
});

test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
        // i.e. the test failed
        const screenshot = await page.screenshot({ fullPage: true });
        await testInfo.attach("failure-screenshot", {
            body: screenshot,
            contentType: "image/png",
        });
    }
});

export { test, expect };