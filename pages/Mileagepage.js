import { test, expect } from '@playwright/test';
import Module from 'node:module';

class Mileagepage {

    constructor(page) {
        this.page = page
        this.Departure = page.locator('#react-select-2-input')
        this.DepartureSelection = page.locator('//span[text()="Pune, Maharashtra, India"]')
        this.Destination = page.locator('#react-select-3-input')
        this.DestinationSelection = page.locator('//span[text()="Surat, Gujarat, India"]')
        this.ToggleButton = page.locator('//div[./span[text()="Round trip"]]/label')
        this.EnterDescription = page.locator('[placeholder="E.g. Trip to client"]')
        this.RateDropDown = page.locator('//div[label[span[text()="Rate"]]]/following-sibling::div')
        this.SelectFromDropDown = page.locator('//span[text()="Fixed VARIABLE TEST"]')
        this.CategoryDropDown = page.locator('//div[.//div[text()="Select Category"]]/div[@data-value]')
        this.SelectCategory = page.locator('//span[text()="Category with limit"]')
        this.ProjectDropDown = page.locator('//div[.//div[text()="Declaree Project"]]/div[@data-value] ')
        this.ProjectSelection = page.locator('//span[text()="External"]')
        this.SaveMileage = page.locator('//span[text()="Save"]')
        this.Expensetoolbar = page.locator("#expense-toolbar")





    }
}


module.exports = Mileagepage