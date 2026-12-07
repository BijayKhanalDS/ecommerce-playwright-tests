/**
 * Practice accounts published by the demo shop itself (saucedemo.com).
 * They are not secrets; the shop shows them on its login page.
 * Each user triggers a different behaviour, which is useful for testing.
 */
export const PASSWORD = process.env.SHOP_PASSWORD ?? 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
} as const;

export interface LoginCase {
  title: string;
  username: string;
  password: string;
  expectedError: string;
}

/** Negative login cases, used by one data-driven test. */
export const INVALID_LOGINS: LoginCase[] = [
  {
    title: 'locked-out user',
    username: USERS.lockedOut,
    password: PASSWORD,
    expectedError: 'Sorry, this user has been locked out',
  },
  {
    title: 'wrong password',
    username: USERS.standard,
    password: 'wrong_password',
    expectedError: 'Username and password do not match any user in this service',
  },
  {
    title: 'empty username',
    username: '',
    password: PASSWORD,
    expectedError: 'Username is required',
  },
  {
    title: 'empty password',
    username: USERS.standard,
    password: '',
    expectedError: 'Password is required',
  },
];
