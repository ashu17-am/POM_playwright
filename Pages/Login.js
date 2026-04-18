exports.loginpage =

    class loginpage {

        constructor(page) {

            this.page = page
            this.Email_Box = page.locator('input#ap_email_login')
            this.continue_button = page.locator('input.a-button-input')
            this.Password_Box = page.locator('#ap_password')
            this.Login_Button = page.locator('#signInSubmit')

        }

        async gotologinpage() {
            await this.page.goto('https://www.amazon.in/')
            await this.page.getByText ('Sign in').click()
        }


        async login(username, Password) {
            await this.Email_Box.fill(username)
            await this.continue_button.click()
            await this.Password_Box.fill(Password)
            await this.Login_Button.click()
            

        }

    }