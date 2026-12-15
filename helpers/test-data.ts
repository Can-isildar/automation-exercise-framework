import { randomUUID } from 'crypto';

export const apiEndpoints = {
  productsList: '/api/productsList',
  brandsList: '/api/brandsList',
  searchProduct: '/api/searchProduct',
  verifyLogin: '/api/verifyLogin',
  createAccount: '/api/createAccount',
  deleteAccount: '/api/deleteAccount',
  updateAccount: '/api/updateAccount',
  getUserDetailByEmail: '/api/getUserDetailByEmail'
} as const;

export const searchTerms = ['top', 'tshirt', 'jean'] as const;

export const testUsers = {
  valid: {
    email: process.env.TEST_USER_EMAIL ?? '',
    password: process.env.TEST_USER_PASSWORD ?? ''
  },
  invalid: {
    email: 'gecersiz@example.com',
    password: 'yanlis-sifre'
  }
};

// Her çağrıda benzersiz e-posta üretir; böylece testler birbirinin hesabıyla çakışmaz.
export const buildNewAccount = () => ({
  name: 'Test User',
  email: `api-test-${randomUUID()}@example.com`,
  password: 'Test1234!',
  title: 'Mr',
  birth_date: '10',
  birth_month: '5',
  birth_year: '1995',
  firstname: 'Test',
  lastname: 'User',
  company: 'Test Company',
  address1: 'Test Street 1',
  address2: 'Apt 2',
  country: 'Canada',
  zipcode: 'M5V 2T6',
  state: 'Ontario',
  city: 'Toronto',
  mobile_number: '5550000000'
});
