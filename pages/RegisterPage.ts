import { Page,Locator} from "@playwright/test";

export class RegisterPage{
    private readonly page:Page;
    private readonly firstName:Locator;
    private readonly lastName:Locator;
    private readonly email:Locator;
    private readonly telephone:Locator;
    private readonly password:Locator;
    private readonly confirmPassword:Locator;
    private readonly newsLetter:Locator;
    private readonly privacyPolicy:Locator;
    private readonly registerContinueButton:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.firstName=page.locator('[name="firstname"]');
        this.lastName=page.locator('[name="lastname"]')
        this.email=page.locator('[name="email"]')
        this.telephone=page.locator('[name="telephone"]')
        this.password=page.locator('[name="password"]')
        this.confirmPassword=page.locator('[name="confirm"]')
        this.newsLetter=page.locator('[value="0"]')
        this.privacyPolicy=page.locator('[name="agree"]')
        this.registerContinueButton=page.locator('[type="submit"]')
    }

    async completeRegistration(fname:string,lName:string,email:string,tele:string,pass:string,cnfPass:string)
    {
        await this.firstName.fill(fname);
        await this.lastName.fill(lName);
        await this.email.fill(email)
        await this.telephone.fill(tele);
        await this.password.fill(pass)
        await this.confirmPassword.fill(cnfPass);
        await this.newsLetter.click();
        await this.privacyPolicy.click();
        await this.registerContinueButton.click()
    }
}