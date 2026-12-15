import { apiEndpoints, buildNewAccount } from '../helpers/test-data';
import { ApiResult, BaseApi } from './BaseApi';

export type NewAccount = ReturnType<typeof buildNewAccount>;
export type Credentials = Pick<NewAccount, 'email' | 'password'>;

export class AccountApi extends BaseApi {
  create(account: NewAccount): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.createAccount, account);
  }

  delete({ email, password }: Credentials): Promise<ApiResult> {
    return this.send('DELETE', apiEndpoints.deleteAccount, { email, password });
  }

  // API hesabı email + password ile bulur; bu yüzden şifre buradan değiştirilemez.
  update(account: NewAccount): Promise<ApiResult> {
    return this.send('PUT', apiEndpoints.updateAccount, account);
  }

  getDetailByEmail(email: string): Promise<ApiResult> {
    return this.send('GET', `${apiEndpoints.getUserDetailByEmail}?email=${encodeURIComponent(email)}`);
  }

  verifyLogin({ email, password }: Credentials): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.verifyLogin, { email, password });
  }

  verifyLoginWithoutEmail(password: string): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.verifyLogin, { password });
  }

  // API'nin desteklemediği metot; negatif test için.
  deleteVerifyLogin(): Promise<ApiResult> {
    return this.send('DELETE', apiEndpoints.verifyLogin);
  }

}
