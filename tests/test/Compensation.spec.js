import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';
import ExpensePage from '../../pages/ExpensePage.js';
import Mileagepage from '../../pages/Mileagepage.js';
import CompensationPage from '../../pages/CompensationPage.js';

//import CompensationPage from '../../page/CompensationPage.js';

test('Verify that user can create compensation', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const expensepage = new ExpensePage(page);
     const compensation = new CompensationPage(page);

    await page.goto('https://app.declareeacceptatie.com/login');
    await loginPage.loginToDeclaree();

    await expensepage.Expensetoolbar.click();
    await compensation.MoneyIcon.click();
    await page.waitForTimeout(1000)

    //to select the compensation type
    await compensation.CompTypeDefault.click();
    await compensation.SelectCompType.click();  
    await page.waitForTimeout(1000)  

    // to enter the description
    await compensation.Description.click();
    await compensation.Description.fill('NewCompensation');
    await page.waitForTimeout(2000) 

    //to upload an image
    //await page.locator('//span[text()="Upload an image, XML or PDF file"]').setInputFiles('./DummyImages/Country PT.jpg')
   await page.locator('#fileupload').setInputFiles('./DummyImages/Country PT.jpg')


    // to select the country 
    await compensation.CountryDropDown.click();
    await compensation.SelectingCountry.click();
    await page.waitForTimeout(3000)

    //to select category
    await compensation.CategorySelection.click();
    await compensation.SelectingCategory.click();
    await page.waitForTimeout(3000)

    //to add hours 
    await compensation.Hours.click();
    await compensation.Hours.fill('2');
  
    // to change the date 
    //await page.locator('#id=expense_expense_date').click();
        //await page.locator('#id=expense_expense_date', { hasText: '18' }).click();

    //to change the project
   // await page.locator('#select2-chosen-245').click();
    //await page.locator('//div[text()="Internal"]').click();
    // await page.waitForTimeout(3000)

    //to clcik on save 
    await page.locator('#save').click();
    await expect(expensepage.Expensetoolbar).toBeVisible();

    

    
}

)
