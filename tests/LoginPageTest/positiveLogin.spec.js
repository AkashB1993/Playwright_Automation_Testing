import { test, expect } from "../../fixtures/loginPageFixture.js";

import { readJSON } from "../../utils/dataReader.js";
import env from "../../config/env.config.js";
import { log } from "winston";
import logger from "../../utils/logger.js";

const users = readJSON("users.json");
import data from "../../utils/dataGenerator.js";

// One test PER valid user — generated from data
for (const [key, user] of Object.entries(users)) {
    if (!user.canLogin) {
        continue;
    }
    test(`valid user "${key}" can log in`, async ({
        loginPage
        // inventoryPage,
    }) => {
        await loginPage.open();
        await loginPage.login(user.username, env.password);
        // expect(await inventoryPage.isLoaded()).toBeTruthy();
        // const customer = data.generateCustomer();
        // logger.info(`Generating the details randomely from file // utils/dataGenerator.js for ${customer}`)
    });
}
