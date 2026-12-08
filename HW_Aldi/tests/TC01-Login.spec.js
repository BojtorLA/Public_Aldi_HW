import { test } from '@playwright/test';
import { LoginPage } from '../POM/loginPage.js';

const baseUrl = 'https://aldi.us';
const email = 'teszt@elek.te';
const password = 'passworD!1';

async function openLogin(page) {
    await page.goto(baseUrl);
    const loginPage = new LoginPage(page);
    await loginPage.goToLogin();
    await loginPage.expectWelcomeBack();
    return loginPage;
}

test('rejects email format', async ({ page }) => {
    const loginPage = await openLogin(page);
    await loginPage.login('emma', '');
    await loginPage.expectLoginErrorUN();
});

test('rejects password format', async ({ page }) => {
    const loginPage = await openLogin(page);
    await loginPage.login(email, 'emma');
    await loginPage.expectLoginErrorPW();
});

test('rejects login with an incorrect password', async ({ page }) => {
    const loginPage = await openLogin(page);
    await loginPage.login(email, 'incorrectPassword123!');
    await loginPage.expectLoginError();
});

test('successful login with valid credentials', async ({ page }) => {
    const loginPage = await openLogin(page);
    await loginPage.login(email, password);
    await loginPage.expectLoginSuccess();
});
