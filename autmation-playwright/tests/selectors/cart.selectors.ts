import { Locator, Page } from "@playwright/test"

export class CartSelectors {

    private readonly product1: Locator
    private readonly product2: Locator
    private readonly product3: Locator
    private readonly viewShoppingCart: Locator
    private readonly titleShopping: Locator
    private readonly total: Locator

    constructor(page: Page) {

        this.product1 = page.locator('button[data-id="1"]')
        this.product2 = page.locator('button[data-id="2"]')
        this.product3 = page.locator('button[data-id="3"]')
        this.viewShoppingCart = page.locator('#view-cart-btn')
        this.titleShopping = page.locator('h2.text-center')
        this.total = page.locator("td[strong='Total:']/following-sibling::td[1]/strong")

    }

    async addProduct() {
        await this.product1.click()
        await this.product2.click()
        await this.product3.click()
    }

    visualizeTitle():Locator {
        return this.titleShopping
    }

    async totalProduct() {
        return this.total
    }

    async openCart() {
        await this.viewShoppingCart.click()
    }


}
