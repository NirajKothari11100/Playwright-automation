import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage.js';
import ExpensePage from '../../pages/ExpensePage.js';


test('Verify that user is able to create expense', async ({ page }) => {
    //await page.goto("https://app.declareeacceptatie.com/declaree/expenses");
    const loginPage = new LoginPage(page);
    const expensepage = new ExpensePage(page)
    await page.goto('https://app.declareeacceptatie.com/login');
    await loginPage.loginToDeclaree();

    /*await expensepage.Expensetoolbar.click();
    expect(await expensepage.ReceiptDropDown).toContainText('Receipt');  // to check the element from the drop down
    await expensepage.receipticon.click();
    expect(await expensepage.Skipbutton).toContainText('Skip Upload');  // to check the element from the pop up and then click 
    await expensepage.Skipbutton.click();

    // to open the expense detail page
    expect(await expensepage.ExpenseHeading).toContainText('Expense');
    await expensepage.description.fill('Create Expense');


    await expensepage.countrydropdown.click();  // to click on drop down
    await expensepage.SelectCountry.click(); // to select the country


    await expensepage.categorydropdown.click(); // to select the category  
    await expensepage.CategorySelection.click();
    await page.waitForTimeout(5000)

    await expensepage.ImageUpload // to upload the image')
    await page.waitForTimeout(5000)
    
    await expensepage.amountadd.clear();  // to addd the amount manually 
    await expensepage.amountadd.fill('100');
    await page.waitForTimeout(5000)

    await expensepage.AddVat.click();  // to click on Add vat icon
    await page.waitForTimeout(5000)

    await expensepage.rate.click();
    await expensepage.VatSelection.click();   // to select VAt from the dropdown

    await expensepage.projectclear.clear();  // to clear the project pre filled value
    await expensepage.projectclear.click();  // to click on the project field
    await expensepage.ProjectValue.click(); // to select the Projevt value

    await expensepage.ExpenseSaveButton.click();  // to click on Save

    //expect(await expensepage.Expensetoolbar).toBeDisplayed();
    await expect(expensepage.Expensetoolbar).toBeVisible();

*/
await expensepage.selectTransactionType('Expense')
await expensepage.CreateExpesne('Create Niraj Exp')
//await page.waitForTimeout(10000)
await expect(expensepage.Expensetoolbar).toBeVisible();
}
)

// Delete Function 
test('Verify user is ablt to delete expense from the list', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const expensepage = new ExpensePage(page)
    await page.goto('https://app.declareeacceptatie.com/login');
    await loginPage.loginToDeclaree();
   

       // to check if is lands on Expense page 
    await expect(expensepage.Expensetoolbar).toBeVisible();

    // to delete the expense after search 
    await expensepage.DeletExpense('Create Niraj Exp')



})
