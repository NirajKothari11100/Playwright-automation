import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';
import ExpensePage from '../../pages/ExpensePage.js';
import Mileagepage from '../../pages/Mileagepage.js';

test('Verify user is able to create mileage', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const expensepage = new ExpensePage(page);
    const mileagepage = new Mileagepage(page);

    await page.goto('https://app.declareeacceptatie.com/login');
    await loginPage.loginToDeclaree();

    await expensepage.Expensetoolbar.click();
    expect(await expensepage.ReceiptDropDown).toContainText('Receipt');  // to check the element from the drop down
    await page.locator('[data-icon="car"]').click();

    // to enter the departure 
    await mileagepage.Departure.click();
    await mileagepage.Departure.type('Pune');
    await mileagepage.DepartureSelection.click();
    
    // to enter destination
    await mileagepage.Destination.click();
    await mileagepage.Destination.type('Surat');
    await mileagepage.DestinationSelection.click();

    // to change the Toggle button 
    await mileagepage.ToggleButton.click();
    await page.waitForTimeout(5000)

    // to enter description 
    await mileagepage.EnterDescription.type('Create New Mileage');

    //to select rate from dropdown
    await mileagepage.RateDropDown.click();
    await mileagepage.SelectFromDropDown.click();
    //await page.waitForTimeout(3000)


    // to slect the category from the dropdown
    await mileagepage.CategoryDropDown.click();
        await page.waitForTimeout(1500)

    await mileagepage.SelectCategory.click();
    await page.waitForTimeout(3000)

    // to select project from dropdown
    //await mileagepage.ProjectDropDown.clear();  // to clear the project pre filled value
    await mileagepage.ProjectDropDown.click();  // to click on the project field
    await mileagepage.ProjectSelection.click(); //to select the Projevt value

    // to save the mileage 
     await mileagepage.SaveMileage.click();

     // to navigate to Landing page
     await expect(expensepage.Expensetoolbar).toBeVisible();



}
)





test('Verify user is able to delete mileage', async ({ page }) => {
 const loginPage = new LoginPage(page);
     const expensepage = new ExpensePage(page)
     await page.goto('https://app.declareeacceptatie.com/login');
     await loginPage.loginToDeclaree();
    
 
        // to check if is lands on Expense page 
     await expect(expensepage.Expensetoolbar).toBeVisible();
 
     await expensepage.DeletExpense('Create New Mileage')
     
}
)
