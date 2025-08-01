import { Page, Locator, expect} from '@playwright/test'

export default class HomePage {
    page: Page

    constructor( page: Page) {
        this.page = page
    }

      async navigateToHome() {
            await this.page.goto('https://www.suncorp.co.nz/')

        }

        async getUrl(): Promise<string> {
            return this.page.url();
        }

        async getTitle(): Promise<string> {
            return this.page.title();
        }

    }