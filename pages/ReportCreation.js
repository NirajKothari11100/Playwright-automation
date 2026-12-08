import { test, expect } from '@playwright/test';
import Module from 'node:module';

class ReportCreation  {

    constructor(page) {

     this.page = page
     this.ReportNavigation = page.locator('#side-nav-reports')
     this.AddReport = page.locator('//*[@id="add-reports"]')
     this.DropDownReport = page.locator('.btn btn-red btn-radius btn-rv-primary')
     this.ReportTitle = page.locator('//h3[text()="Add new report"]')
     this.TitleClear = page.locator('#form_name')
     this.ReportName = page.locator('#form_name')
     this.ReportSave = page.locator('[value="Save"]')
}
}

module.exports = ReportCreation