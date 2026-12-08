import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';


test('Verify that user is able to Login to the App', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goTo('https://app.declareeacceptatie.com/login');
    await loginPage.loginToDeclaree();
})

/*test('login test',async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://app.declareeacceptatie.com/login");

});*/


/*test('Page Playwright test', async ({ page }) => {
    await page.goto("https://app.declareeacceptatie.com/login");

    //User credential
    const username = page.locator('#username');
    const password = page.locator('#password');
    const submit = page.locator('.btn-primary-login');

    console.log(await page.title());
    await expect(page).toHaveTitle("Declaree | Login");
    // await expect (page).locator('.login-subtitle').toContainText("Submit, approve, and control finances effortlessly.");

    //dropdown

    await page.locator(".lang-switcher__toggle").click();
    await page.locator('[href="/login?_locale=en"]').click();
    await page.waitForLoadState('networkidle');

    //Incorrect Username
    await username.fill('snehajaa@cybage.com');
    await password.fill('Test@123');
    await submit.click();
    await expect(page.locator('.login-error')).toContainText('Invalid credentials.');
    await username.clear();

    //Correct credentials 
    await username.fill("snehaja@cybage.com");
    await password.fill('Test@123');
    await submit.click();
    await expect(page.locator('#expense-toolbar')).toBeVisible();

    console.log(await page.title());
})*/

