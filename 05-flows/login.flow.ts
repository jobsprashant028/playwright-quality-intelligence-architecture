import { LoginPage } from '../03-pages/login.page';

export class LoginFlow {
  constructor(private readonly loginPage: LoginPage) {}
  async loginAsStandardUser() {
    await this.loginPage.goto();
    await this.loginPage.login('standard-user', 'password');
  }
}
