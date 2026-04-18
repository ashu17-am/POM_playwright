import {test, expect} from '@playwright/test'

test.describe('validate nav to homescreen', async ({page})=> {
    await page.goto ("https://www.amazon.in/")

    await page.locator ('input#twotabsearchtextbox').click()
    await page.locator ('#nav-logo-sprites').click()

})