import { test, expect } from '@playwright/test'
import { loginpage } from '../Pages/Login'

test('Login', async ({ page }) => {

    const login = new loginpage(page)
    await login.gotologinpage()
    await login.login('ashu.17kumar98@gmail.com', 'P@ssw0rd@4551')

    // await page.goto('https://www.amazon.in/')
    // await page.getByText ('Sign in').click()
    // await page.locator ('#ap_email_login').fill('ashu.17kumar98@gmail.com')
    // await page.locator ('input.a-button-input').click()
    // await page.locator ('#ap_password').fill('P@ssw0rd@4551')
    // await page.locator ('#signInSubmit').click()  
    // await page.waitForTimeout(5000)
})