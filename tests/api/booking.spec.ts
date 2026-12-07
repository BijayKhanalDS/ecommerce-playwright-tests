import { test, expect, type APIRequestContext } from '@playwright/test';
import { API_CREDENTIALS, newBooking, type Booking } from '../../test-data/bookings';

async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', { data: API_CREDENTIALS });
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.token, 'auth should return a token').toBeTruthy();
  return body.token as string;
}

async function createBooking(request: APIRequestContext, booking: Booking): Promise<number> {
  const response = await request.post('/booking', { data: booking });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.bookingid as number;
}

test.describe('Booking API', () => {
  test('health check responds @smoke @regression', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
  });

  test('create a booking and read it back @smoke @regression', async ({ request }) => {
    const booking = newBooking();
    const id = await createBooking(request, booking);

    const response = await request.get(`/booking/${id}`);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(booking);
  });

  test('update a booking with a valid token @regression', async ({ request }) => {
    const token = await getToken(request);
    const id = await createBooking(request, newBooking());
    const updated = newBooking({ totalprice: 300, additionalneeds: 'Late checkout' });

    const response = await request.put(`/booking/${id}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(updated);
  });

  test('update is refused without a token @regression', async ({ request }) => {
    const id = await createBooking(request, newBooking());
    const response = await request.put(`/booking/${id}`, { data: newBooking({ totalprice: 1 }) });
    expect(response.status()).toBe(403);
  });

  test('delete a booking, then it is gone @regression', async ({ request }) => {
    const token = await getToken(request);
    const id = await createBooking(request, newBooking());

    const deleted = await request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
    expect(deleted.status()).toBe(201);

    const after = await request.get(`/booking/${id}`);
    expect(after.status()).toBe(404);
  });

  test('search bookings by name returns the new booking @regression', async ({ request }) => {
    const booking = newBooking();
    const id = await createBooking(request, booking);

    const response = await request.get('/booking', {
      params: { firstname: booking.firstname, lastname: booking.lastname },
    });
    expect(response.status()).toBe(200);
    const ids = (await response.json()).map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(id);
  });

  test('auth with wrong password does not return a token @regression', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: API_CREDENTIALS.username, password: 'wrong' },
    });
    const body = await response.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});
