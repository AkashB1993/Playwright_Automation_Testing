import { ROUTES } from "../utils/constants";
import logger from "../utils/logger.js"

export class BasePage {

    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto(ROUTES.LOGIN);
        await this.page.goto(ROUTES.LOGIN);
        logger.info(`Naviagating to : ${ROUTES.LOGIN}`)
        await this.page.goto(ROUTES.INVENTRY);
    }

    // Safe click: wait until visible, THEN click
    async click(locator) {
        await locator.waitFor({ status: "visible" });
        await locator.click();
        logger.info(`Clicked element : ${this._describe(locator)}`)
    }
    // Safe fill: wait until visible, THEN type
    async fill(locator, text) {
        await locator.waitFor({ status: "visible" });
        await locator.fill(text);
        logger.info(`Filled "${text}" into: ${this._describe(locator)}`);
    }
    async getText(locator) {
        await locator.waitFor({ status: "visible" });
        return (await locator.innerText()).trim();
    }

    async isVisible(locator) {
        const element = this._resolve(locator);
        return element.isVisible();
    }


    
    async count(locator) {
        return this._resolve(locator).count();
    }

    async getAllTexts(locator) {
        const element = this._resolve(locator);
        return (await element.allInnerTexts()).map((t) => t.trim());
    }

    async selectByValue(locator, value) {
        await this._resolve(locator).selectOption(value);
        logger.info(`Selected option "${value}" in: ${this._describe(locator)}`);
    }

    async openNewTab(action) {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent("page"),
            action(),
        ]);
        await newPage.waitForLoadState();
        return newPage;
    }

    getUrl() {
        return this.page.url();
    }





    /**
     * Describe a locator for logging.
     * @private
     */
    _describe(locator) {
        return typeof locator === "string" ? locator : locator.toString();
    }

    /**
 * Resolve a string selector or Locator into a Locator.
 * @private
 */
    _resolve(locator) {
        return typeof locator === "string" ? this.page.locator(locator) : locator;
    }

}