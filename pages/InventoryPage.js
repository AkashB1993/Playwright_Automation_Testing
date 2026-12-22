import { BasePage } from "./BasePage";
import { ROUTES } from "../utils/constants.js";
import { logger } from "../utils/logging/logger.js";
import { slugify, parsePrice } from "../utils/strings/stringUtils.js";

export class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.pageTitle = page.locator(".title");
        // this.product = page.locator( "//div[@class='inventory_item_name ' and //*[contains(text(),'Sauce Labs Backpack')]]");
        this.inventoryItems = page.locator(".inventory_item");
        this.itemNames = page.locator(".inventory_item_name");
        this.itemPrices = page.locator(".inventory_item_price");
        // XPath locator (image inside product card)
        this.itemImages = page.locator("//div[@class='inventory_item_img']//img");  //img[@data-test='inventory-item-sauce-labs-backpack-img']

        // CSS attribute locator
        this.sortDropdown = page.locator("[class='product_sort_container']");
        this.cartBadge = page.locator(".shopping_cart_badge");

        // XPath locator for the cart link
        this.cartLink = page.locator("//a[@class='shopping_cart_link']");

        // Burger menu — mix of CSS (id) and built-in role locator
        this.menuButton = page.locator("#react-burger-menu-btn");
        this.logOut = page.getByRole("button", { name: "Logout" });
        this.resetLink = page.locator("#reset_sidebar_link");

        // Footer social media links (each opens in a NEW browser tab)
        this.twitterLink = page.locator("//li[@class='social_x']");
        this.facebookLink = page.locator("//li[@class='social_facebook']");
        this.linkedinLink = page.locator("//li[@class='social_linkedin']");
    }

    // async selectProducts(product) {
    //     this.product = page.locator('//div[@class="inventory_item_name " and //*[contains(text(),"`${products}`")]]');
    // }

    addToCartButton(productName) {
        const id = this._toId(productName);
        return this.page.locator(`[data-test="add-to-cart-${id}"]`);
    }

    _toId(productName) {
        return slugify(productName);
    }

    removeButton(productName) {
        const id = this._toId(productName);
        return this.page.locator(`[data-test="remove-${id}"]`);
    }

    /** Add a single product to the cart by name. */
    async addProductToCart(productName) {
        await this.click(this.addToCartButton(productName));
        logger.info(`Added product to cart: ${productName}`);
    }

    /** Remove a product from the cart via the inventory page. */
    async removeProductFromCart(productName) {
        await this.click(this.removeButton(productName));
        logger.info(`Removed product from cart: ${productName}`);
    }

    /** Add multiple products in one call. */
    async addMultipleProducts(productNames = []) {
        for (const name of productNames) {
            await this.addProductToCart(name);
        }
    }

    /** Number of products displayed. */
    async getProductCount() {
        return this.count(this.inventoryItems);
    }


    /** Array of all product names. */
    async getProductNames() {
        return this.getAllTexts(this.itemNames);
    }

    /** Sort products using the dropdown value. */
    async sortBy(sortValue) {
        await this.selectByValue(this.sortDropdown, sortValue);
        logger.info(`Sorted inventory using option: ${sortValue}`);
    }

    /** Get the cart badge count (0 if not present). */
    async getCartCount() {
        if (await this.isVisible(this.cartBadge)) {
            return parseInt(await this.getText(this.cartBadge), 10);
        }
        return 0;
    }

    /** Navigate to the cart page. */
    async goToCart() {
        await this.click(this.cartLink);
        logger.info("Opened the shopping cart");
    }

    /** Open a product detail page by clicking its name. */
    async openProductDetails(productName) {
        await this.click(this.itemNames.filter({ hasText: productName }));
    }
    async logout() {
        await this.click(this.menuButton);
        await this.click(this.logoutButton);
        logger.info("Logged out of the application");
    }

    /** Reset the application state via the burger menu (clears the cart). */
    async resetAppState() {
        await this.click(this.menuButton);
        await this.click(this.resetLink);
    }

    async openSocialLink(network) {
        const links = {
            twitter: this.twitterLink,
            facebook: this.facebookLink,
            linkedin: this.linkedinLink,
        };
        const link = links[network];
        if (!link) {
            throw new Error(`Unknown social network: ${network}`);
        }
        return this.openNewTab(async () => {
            await link.click();
        });
    }

    /** Verify inventory page is loaded. */
    async isLoaded() {
        return this.getUrl().includes(ROUTES.INVENTRY);
    }

    /** Array of all product prices as numbers. */
    async getProductPrices() {
        const priceStrings = await this.getAllTexts(this.itemPrices);
        return priceStrings.map((p) => parsePrice(p));
        /*Visual flow
                this.itemPrices
                  ↓
                getAllTexts()
                  ↓
                [
                  "$29.99",
                  "$9.99",
                  "$15.99"
                ]
                  ↓
                map()
                  ↓
                parsePrice("$29.99") → 29.99
                parsePrice("$9.99")  → 9.99
                parsePrice("$15.99") → 15.99
                  ↓
                [
                  29.99,
                  9.99,
                  15.99
                ]*/
    }

    async getProductPrice(productName) {
        const item = this.inventoryItems.filter({ hasText: productName });
        const priceText = await this.getText(item.locator(".inventory_item_price"));
        return parseP                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   zrice(priceText);
    }

} export default InventoryPage;