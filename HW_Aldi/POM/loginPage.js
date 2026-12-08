import { expect } from '@playwright/test';
import loginPage from '../Locators/dashboard_login.json' assert { type: 'json' };

export class LoginPage {

    constructor(page) {
        this.page = page;
        this.signInRegisterButton = page.locator(loginPage.signInRegisterButton);
        this.cookieAccept = page.locator(loginPage.cookieAccept);
        this.dialogConfirmButton = page.locator(loginPage.dialogConfirmButton);
        this.welcomeBackButton = page.locator(loginPage.welcomeBackButton);
        this.emailInput = page.locator(loginPage.emailInput);
        this.passwordInput = page.locator(loginPage.passwordInput);
        this.enabledLoginButton = page.locator(loginPage.enabledLoginButton);
        this.disabledLoginButton = page.locator(loginPage.disabledLoginButton);
        this.invalidPasswordError = page.locator(loginPage.invalidPasswordError);
        this.invalidEmailError = page.locator(loginPage.invalidEmailError);
        this.loginError = page.locator(loginPage.loginError);
        this.dashboardTitle = page.locator(loginPage.dashboardTitle);
        this.aldiLogo = page.locator(loginPage.aldiLogo);
    }

    async goToLogin(){
        // await this.page.waitForLoadState('load');
        await this.signInRegisterButton.waitFor({ state: 'visible' });
        // if (await this.cookieAccept.isVisible().catch(() => false)) {
            await this.cookieAccept.click();
        // }
        // if (await this.dialogConfirmButton.isVisible().catch(() => false)) {
            await this.dialogConfirmButton.click();
        // }

        await this.signInRegisterButton.click();
        await this.expectWelcomeBack();
    }
    
    async login(email, password) {
        await this.welcomeBackButton.click();
        email = email ?? '';
        password = password ?? '';
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.aldiLogo.click();
        if (await this.enabledLoginButton.isVisible().catch(() => false)) {
            console.log('Gomb engedélyezve:', await this.enabledLoginButton.isEnabled());
            await this.enabledLoginButton.click();
        }
        else {
            console.log('Gomb inaktív:', await this.disabledLoginButton.isEnabled());
        }
    }

    async expectWelcomeBack() {
        await expect(
            this.welcomeBackButton
        ).toBeVisible({ timeout: 10_000 });
    }

    async expectLoginErrorPW() {
        await expect(
            this.invalidPasswordError
        ).toBeVisible({ timeout: 10_000 });
    }
    
    async expectLoginErrorUN() {
        await expect(
            this.invalidEmailError
        ).toBeVisible({ timeout: 10_000 });
    }

    async expectLoginError() {
        await expect(
            this.loginError
        ).toBeVisible({ timeout: 10_000 });
    }

    async expectLoginSuccess() {
        await expect(
            this.signInRegisterButton
        ).not.toBeVisible({ timeout: 10_000 });
    }

    async expectDashboardVisible() {
        await expect(
            this.dashboardTitle
        ).toBeVisible({ timeout: 10_000 });
    }
}