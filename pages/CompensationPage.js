import { test, expect } from '@playwright/test';
import Module from 'node:module';

class CompensationPage {

    constructor(page) {
         this.page = page
        this.CompensationDescription = page.locator('//span[text()="expense[description]"]')
        this.MoneyIcon = page.locator('[data-icon="money-bill"]')
        this.CompTypeDefault = page.locator('//span[text()="Comp1"]')
        this.SelectCompType = page.locator('[title="Test 123"]')
        this.Description = page.locator('#expense_description')
        this.CountryDropDown = page.locator('#s2id_expense_country')
        this.SelectingCountry = page.locator ('[title="United Kingdom"]');
        this.CategorySelection = page.locator('#s2id_expense_category')
        this.SelectingCategory = page.locator('[title="Food"]')
        this.Hours =  page.locator('#expense_number')
    }

}

module.exports = CompensationPage