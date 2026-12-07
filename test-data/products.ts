import type { CustomerInfo } from '../pages/CheckoutPage';

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
} as const;

export const CUSTOMER: CustomerInfo = {
  firstName: 'Test',
  lastName: 'Customer',
  postalCode: '10319',
};

/** Checkout form cases where one required field is missing. */
export const MISSING_FIELD_CASES: { field: string; info: CustomerInfo; expectedError: string }[] = [
  { field: 'first name', info: { ...CUSTOMER, firstName: '' }, expectedError: 'First Name is required' },
  { field: 'last name', info: { ...CUSTOMER, lastName: '' }, expectedError: 'Last Name is required' },
  { field: 'postal code', info: { ...CUSTOMER, postalCode: '' }, expectedError: 'Postal Code is required' },
];
