import { APIRequestContext } from '@playwright/test';
import { Logger } from '../utils/logger';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface ApiResult {
  status: number;
  // Yanıtın şekli burada bilinmez; testte şema ile doğrulanır.
  body: unknown;
}

export abstract class BaseApi {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  protected async send(
    method: HttpMethod,
    url: string,
    form?: Record<string, string>
  ): Promise<ApiResult> {
    const res = await this.request.fetch(url, { method, form });
    const status = res.status();
    const text = await res.text();
    Logger.info(`${method} ${url} -> HTTP ${status}`);

    try {
      return { status, body: JSON.parse(text) };
    } catch {
      // Sunucu yoğunken JSON yerine HTML hata sayfası dönebiliyor.
      throw new Error(`${method} ${url} JSON dönmedi (HTTP ${status}): ${text.slice(0, 200)}`);
    }
  }
}
