import { BasePage } from "../pages/BasePage"
import { ROUTES } from "../utils/constants";
import logger from "../utils/logger";


export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        // Locators live HERE, not in the test
        this.usernameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.getByRole("button", { name: "Login" });
        this.errorMessage = page.locator("[data-test='error']");
        this.errorButton = page.locator("[class='error-button']");
    }
    async open() {
        await this.page.goto(ROUTES.LOGIN);
    }

    async login(username, password) {
        try {
            await this.fill(this.usernameInput, username);
            await this.fill(this.passwordInput, password);
            await this.click(this.loginButton);
        } catch (error) {
            const details = error instanceof Error ? error.stack || error.message : String(error);
            logger.error(`Login form submission failed: ${details}`);
            throw error;
        }

    }
    async getErrorMessage() {
        const message = await this.getText(this.errorMessage);
        logger.debug(`Login error displayed: ${message}`);
        return message;
    }
    async hasError() {
        const visible = await this.isVisible(this.errorMessage);
        logger.debug(`Login error visible: ${visible}`);
        return visible;
    }

    async dismissError() {
        await this.click(this.errorButton);
        logger.info("Dismissed login error message");
    }

}
export default LoginPage;
