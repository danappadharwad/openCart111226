import { test } from '../fixtures/PageFixtures';

test('Customer Registration @dan', async ({ homePage, registerPage }) => {
    await test.step('1) open registration page', async () => {
        await homePage.customerRegistration();
    });

    await test.step('2) complete and submit registration form', async () => {
        await registerPage.completeRegistration(
            'danappa',
            'dharwad',
            'daddy26@gmail.com',
            '1234567890',
            'daddy@123',
            'daddy@123'
        );
    });
});