# Automation Exercise - Playwright Test Framework

Automation Exercise için Playwright ve TypeScript tabanlı UI/API test mimarisi.

## Proje Yapısı

```text
pages/                      # Page Object Model sınıfları
  BasePage.ts               # Ortak sayfa davranışları
  HomePage.ts
  LoginPage.ts
  ProductsPage.ts
tests/
  auth.setup.ts             # Oturum/kimlik doğrulama setup dosyası
  ui/                       # UI test senaryoları
  api/                      # API test senaryoları
helpers/
  apiClient.ts              # API request context yapılandırması
  test-data.ts              # Test kullanıcıları ve veri sabitleri
utils/
  logger.ts                 # Ortak loglama
playwright.config.ts        # Ortak Playwright yapılandırması
tsconfig.json
package.json
```

## Kurulum

```powershell
npm install
npx playwright install
```

## Komutlar

```powershell
npm test
npm run test:headed
npm run test:ui
npm run test:api
npm run typecheck
npm run allure:generate
npm run allure:open
```

## Yapılandırma

- Varsayılan UI adresi: `https://automationexercise.com`
- UI adresini `UI_BASE_URL` ortam değişkeniyle değiştirebilirsiniz.
- Varsayılan API adresi: `https://automationexercise.com/api`
- API adresini `API_BASE_URL` ortam değişkeniyle değiştirebilirsiniz.

## Raporlama

HTML raporları `playwright-report/`, Allure ham sonuçları `allure-results/` altında oluşturulur.
