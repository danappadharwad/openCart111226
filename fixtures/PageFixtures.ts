import { test as base} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';

type PageFixtures={homePage:HomePage; registerPage:RegisterPage};

export const test=base.extend<PageFixtures>({

    homePage:async({page},use)=>{
        await page.goto('https://tutorialsninja.com/demo/')
        await use(new HomePage(page))
    },
    registerPage:async({page},use)=>{
        await use(new RegisterPage(page))
    }
})

test.afterEach(async({page, context})=>{
    await page.close()
    await context.close()
})
export {expect} from '@playwright/test';