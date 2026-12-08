import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';
import ExpensePage from '../../pages/ExpensePage.js';
import ReportCreation from '../../pages/ReportCreation.js';

test("Veriry that user can create a report", async ({ page }) => {

        const loginPage = new LoginPage(page);
        const expensepage = new ExpensePage(page)
        await page.goto('https://app.declareeacceptatie.com/login');
        await loginPage.loginToDeclaree();
        const reportcreation = new ReportCreation(page)

        await expensepage.Expensetoolbar.click();  // to check if landed on correct page 

        await reportcreation.ReportNavigation.click();
        await reportcreation.AddReport.click();
        await page.waitForTimeout(3000)

        //await reportcreation.DropDownReport.click()
        //await page.waitForTimeout(3000)

        await reportcreation.ReportTitle.click()
        await reportcreation.TitleClear.clear();
        await reportcreation.ReportName.fill("New Report")
        await reportcreation.ReportSave.click();

}
)

test("Verify that user can create a Expense from inside report", async ({ page }) => {

        const loginPage = new LoginPage(page);
        const expensepage = new ExpensePage(page)
        await page.goto('https://app.declareeacceptatie.com/login');
        await loginPage.loginToDeclaree();
        const reportcreation = new ReportCreation(page)

        await page.locator('#side-nav-reports').click();
        await page.locator('//tbody/tr[1]/td[1]/input').click();
        await page.waitForTimeout(5000)
        await page.locator('td.cname a').first().click();
        await page.waitForTimeout(5000)

        // to click on Add expense button 
        await page.locator('[title="Add expense"]').click();
        await page.locator('[title="Upload expense"]').click() //upload expense icon
        await page.locator('.skip-upload-button-container').click(); //Skip upload button

        // to open the expense detail page
        await page.locator('[placeholder="E.g. Lunch with customer"]').fill('Create Expense');
        await page.locator('//div[text()="Select country"]/following-sibling::div').click();  // to click on country drop down
        await page.locator('//span[text()="Germany"]').click();  // // to select the country
        await page.locator('#react-select-6-input').click() // to open the category dropdown 
        await page.locator('//span[text()="Food"]').click();  // to selecet the category 
        await page.locator("//*[contains(normalize-space(.),'Amount (inc. VAT')]/following-sibling::input").clear(); // to clear  rhe amnount field 
        await page.locator("//*[contains(normalize-space(.),'Amount (inc. VAT')]/following-sibling::input").fill('100');  // to enter the amount 
        await page.locator('//span[text()="Add VAT"]').click();  // to click on Add Vat icon
        await page.locator(".select-vats0").click();  // 
        await page.locator('//span[text()="Vat zero"]').click();   // to select VAt from the dropdown
        await page.locator('#react-select-8-input').clear();  // to clear the project pre filled value
        await page.locator('#react-select-8-input').click();   // to click on the project field
        await page.locator('//span[text()="External"]').click(); // to select the Projevt value 
        await page.locator('//span[text()="Save"]').click();  // to click on Save

}
)








