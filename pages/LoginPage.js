import { test, expect } from '@playwright/test';
import Module from 'node:module';

class LoginPage {

    constructor(page) {
        //super(page)
        this.page = page
        this.emailTextbox = page.locator("#username")
        this.passwordTextbox = page.locator("#password")
        this.loginButton = page.locator(".btn-primary-login")
    }




    async goTo(URLFromTest) {

        await this.page.goto(URLFromTest)
        await this.page.waitForLoadState('networkidle')
    }

    async loginToDeclaree() {
        await this.emailTextbox.fill('tarunmi@cybage.com');
        await this.passwordTextbox.fill('Test@123');
        await this.loginButton.click();
        await expect(this.page.locator('#expense-toolbar')).toBeVisible();

        
}
}
module.exports = LoginPage