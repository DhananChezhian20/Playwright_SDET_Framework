import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ClientRegistrationResponse {
  accessToken: string;
}

export interface OrderCreationResponse {
  created: boolean;
  orderId: string;
}

export async function requestWithRedirect(
  request: APIRequestContext,
  method: 'POST' | 'PATCH' | 'DELETE',
  url: string,
  options: { headers?: Record<string, string>; data?: unknown } = {},
): Promise<APIResponse> {
  let response = await request.fetch(url, {
    method,
    headers: options.headers,
    data: options.data,
    maxRedirects: 0,
  });
  if ([301, 302, 307, 308].includes(response.status())) {
    const location = response.headers()['location'];
    if (!location) {
      throw new Error(`Redirect response from ${url} did not contain a Location header`);
    }
    const baseUrl = process.env.API_BASE_URL ?? 'https://simple-books-api.glitch.me';
    const redirectUrl = new URL(location, baseUrl).toString();
    response = await request.fetch(redirectUrl, {
      method,
      headers: options.headers,
      data: options.data,
      maxRedirects: 0,
    });
  }
  return response;
}

export async function registerClient(
  request: APIRequestContext,
  clientName: string,
  clientEmail: string,
): Promise<ClientRegistrationResponse> {
  const response = await request.post('/api-clients/', {
    data: { clientName, clientEmail },
  });
  if (response.status() !== 201) {
    throw new Error(`Client registration failed (${response.status()}): ${await response.text()}`);
  }
  return (await response.json()) as ClientRegistrationResponse;
}

export async function createOrder(
  request: APIRequestContext,
  token: string,
  bookId: number,
  customerName: string,
): Promise<APIResponse> {
  return requestWithRedirect(request, 'POST', '/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { bookId, customerName },
  });
}
