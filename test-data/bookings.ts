/**
 * Practice API: Restful Booker (restful-booker.herokuapp.com), a public API
 * built for API-testing practice. The admin credentials below are published in
 * its own documentation; override them with environment variables if needed.
 */
export const API_CREDENTIALS = {
  username: process.env.API_USER ?? 'admin',
  password: process.env.API_PASSWORD ?? 'password123',
};

// A type alias (not an interface) so it fits Playwright's toMatchObject signature.
export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};

/** Unique names per run, so parallel runs do not clash. */
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  const id = Date.now().toString(36);
  return {
    firstname: `Test${id}`,
    lastname: 'Customer',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-02-01', checkout: '2027-02-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
