import { test, expect } from '@playwright/test';
import { createOrder, registerClient, requestWithRedirect } from '../../utils/apiHelpers';
import { uniqueValue } from '../../utils/testData';

test.describe('Simple Books API - authentication and orders', () => {
  test('registers a client and generates an authentication token', async ({ request }) => {
    const clientName = uniqueValue('SDET Client');
    const clientEmail = `${uniqueValue('sdet')}@example.com`;
    const response = await request.post('/api-clients/', {
      data: { clientName, clientEmail },
    });

    expect(response.status()).toBe(201);
    const body = (await response.json()) as { accessToken: string };
    expect(body.accessToken).toBeTruthy();
    expect(typeof body.accessToken).toBe('string');
  });

  test('creates, updates, and deletes an order with a dynamically generated token', async ({ request }) => {
    const clientName = uniqueValue('Order Client');
    const clientEmail = `${uniqueValue('order')}@example.com`;
    const registration = await registerClient(request, clientName, clientEmail);
    expect(registration.accessToken).toBeTruthy();

    const originalCustomer = uniqueValue('Original Customer');
    const createResponse = await createOrder(request, registration.accessToken, 1, originalCustomer);
    expect(createResponse.status()).toBe(201);
    const created = (await createResponse.json()) as { created: boolean; orderId: string };
    expect(created.created).toBe(true);
    expect(created.orderId).toBeTruthy();

    const updatedCustomer = uniqueValue('Updated Customer');
    const patchResponse = await requestWithRedirect(request, 'PATCH', `/orders/${created.orderId}`, {
      headers: { Authorization: `Bearer ${registration.accessToken}` },
      data: { customerName: updatedCustomer },
    });
    expect(patchResponse.status()).toBe(204);
    await expect(patchResponse).toBeOK();

    const deleteResponse = await requestWithRedirect(request, 'DELETE', `/orders/${created.orderId}`, {
      headers: { Authorization: `Bearer ${registration.accessToken}` },
    });
    expect(deleteResponse.status()).toBe(204);
    await expect(deleteResponse).toBeOK();
    expect(await deleteResponse.text()).toBe('');
  });
});
