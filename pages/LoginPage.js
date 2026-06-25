class LoginPage {

    constructor(page, context) {

        this.page = page;
        this.context = context;

        this.username = 'form input[name="userid"]';
        this.password = 'form input[name="pswrd"]';

        this.loginButton =
            '.widget:has-text("Simple Login Page") input[value="Login"]';
    }

    async navigate() {

        await this.page.goto(
            'https://omayo.blogspot.com/',
            { waitUntil: 'domcontentloaded' }
        );
    }

    async enterUsername(username) {

        await this.page.locator(this.username)
            .fill(username);
    }

    async enterPassword(password) {

        await this.page.locator(this.password)
            .fill(password);
    }

    async clickLogin() {
        console.log("first page title:",
            await this.page.title()
        );
        const pagePromise =
            this.context.waitForEvent('page');

        await this.page.locator(this.loginButton)
            .click();

        this.newPage = await pagePromise;

        await this.newPage.waitForLoadState();
    }

    async printTitle() {

        console.log("second page title:",
            await this.newPage.title()
        );
    }
}

module.exports = LoginPage;