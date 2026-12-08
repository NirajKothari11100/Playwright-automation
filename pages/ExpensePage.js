import { test, expect } from '@playwright/test';
import Module from 'node:module';

class ExpensePage {

    constructor(page) {
        //super(page)
        this.page = page
        this.Expensetoolbar = page.locator("#expense-toolbar")
        this.receipticon = page.locator('[data-icon="receipt"]')
        this.Skipbutton = page.locator(".skip-upload-button-container")
        this.ReceiptDropDown = page.locator('.tw-flex-1').first()
        this.ExpenseHeading = page.locator('.col-display-flex').first()
        this.description = page.locator('[placeholder="E.g. Lunch with customer"]')
        this.countrydropdown = page.locator('#react-select-2-input')
        this.SelectCountry = page.locator('//span[text()="Germany"]')
        this.categorydropdown = page.locator('#react-select-6-input')
        this.CategorySelection = page.locator('//span[text()="Food"]')
        this.ImageUpload = page.locator('input[accept*="image/webp"]')
        this.amountadd = page.locator("//*[contains(normalize-space(.), 'Amount (inc. VAT')]/following-sibling::input")
        this.AddVat = page.locator('//span[text()="Add VAT"]')
        this.rate = page.locator(".select-vats0")
        this.VatSelection = page.locator('//span[text()="Vat zero"]')
        this.projectclear = page.locator('#react-select-8-input')
        this.ProjectValue = page.locator('//span[text()="External"]')
        this.ExpenseSaveButton = page.locator('//span[text()="Save"]')
        this.mileageicon = page.locator('[data-icon="car"]')




        //Delete Function locators
        this.EnterName = page.locator('#filters_description')
        this.SearchButton = page.locator("//button[text()='Search']")
        this.SelectExpenseFromList = page.locator('//tbody/tr[1]/td[1]/input')
        this.DeleteIcon = page.locator('#bulk-delete')
        this.deletepopup = page.locator("//div[text()='Are you sure to remove all selected expenses?']");
        this.ClickOk = page.locator('//a[text()="OK"]')
        this.DeletToast = page.locator('//span[text()="The selected expenses have been removed."]')


    }

    async selectTransactionType(trxType){  // this locators are reusable to create everytype of expenses. so to resuse it we have written a function and we will call this function in spec file 
        await this.Expensetoolbar.click()
        await expect(this.ReceiptDropDown).toContainText('Receipt');
        if (trxType == 'Expense'){
            this.receipticon.click();
        }
        else {
            this.mileageicon.click();
        }
    }

    //Create expense function 
    async CreateExpesne(CreateAnyExpense) {
        // await this.Expensetoolbar.click()
        // await expect(this.ReceiptDropDown).toContainText('Receipt');
        // await this.receipticon.click();
        await expect(this.Skipbutton).toContainText('Skip Upload');
        await this.Skipbutton.click();
        await expect(this.ExpenseHeading).toContainText('Expense');
        await this.description.fill(CreateAnyExpense);
        await this.countrydropdown.click();
        await this.SelectCountry.click();
        await this.categorydropdown.click();
        await this.CategorySelection.click();
        await this.ImageUpload.setInputFiles('./DummyImages/Country PT.jpg');
        await this.amountadd.clear();
        await this.amountadd.fill('100');
        await this.AddVat.click();
        await this.rate.click();
        await this.projectclear.clear();
        await this.projectclear.click();
        await this.ProjectValue.click();
        await this.ExpenseSaveButton.click();
        
        //await expect(this.DeletToast).toBeVisible();

    }

    // Delete function
    async DeletExpense(AnyExpense) {
        await this.EnterName.click()
        await this.EnterName.clear()
        await this.EnterName.fill(AnyExpense)
        await this.SearchButton.click()
        await this.SelectExpenseFromList.click()
        await this.DeleteIcon.click()
        await this.deletepopup.click()
        await this.ClickOk.click()
        await expect(this.DeletToast).toBeVisible()

    }




    /*sync goTo(URLFromTest) {
 
         await this.page.goto(URLFromTest)
         await this.page.waitForLoadState('networkidle')
     }
 
     async loginToDeclaree() {
         await this.emailTextbox.fill('tarunmi@cybage.com');
         await this.passwordTextbox.fill('Test@123');
         await this.loginButton.click();
         await expect(this.page.locator('#expense-toolbar')).toBeVisible();*/
}


module.exports = ExpensePage