import { apiEndpoints } from '../helpers/test-data';
import { ApiResult, BaseApi } from './BaseApi';

export class BrandsApi extends BaseApi {
  getList(): Promise<ApiResult> {
    return this.send('GET', apiEndpoints.brandsList);
  }

  // API'nin desteklemediği metot; negatif test için.
  putList(): Promise<ApiResult> {
    return this.send('PUT', apiEndpoints.brandsList);
  }
}
