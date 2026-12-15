import { apiEndpoints } from '../helpers/test-data';
import { ApiResult, BaseApi } from './BaseApi';

export class ProductsApi extends BaseApi {
  getList(): Promise<ApiResult> {
    return this.send('GET', apiEndpoints.productsList);
  }

  // API'nin desteklemediği metot; negatif test için.
  postList(): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.productsList);
  }

  search(term: string): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.searchProduct, { search_product: term });
  }

  searchWithoutTerm(): Promise<ApiResult> {
    return this.send('POST', apiEndpoints.searchProduct);
  }
}
