class LoginPage {
    get emailInput() { return $('~email'); }
    get passwordInput() { return $('~password'); }
    get loginButton() { return $('~login'); }

    async login(email, password) {
        await this.emailInput.waitForDisplayed({ timeout: 30000 });
        await this.emailInput.setValue(email);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

export default new LoginPage();