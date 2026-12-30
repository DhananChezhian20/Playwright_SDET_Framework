import { test, expect } from '@playwright/test';

test.describe('Simple Books API - books', () => {
  test('checks API health', async ({ request }) => {
    const response = await request.get('/status');
    expect(response.status()).toBe(200);
    await expect(response).toBeOK();
    await expect(response.json()).resolves.toEqual({ status: 'OK' });
  });

  test('retrieves all available books', async ({ request }) => {
    const response = await request.get('/books');
    expect(response.status()).toBe(200);
    const books = (await response.json()) as Array<{ id: number; name: string; type: string; available: boolean }>;
    expect(Array.isArray(books)).toBe(true);
    expect(books.length).toBeGreaterThan(0);
    expect(books[0]).toEqual(expect.objectContaining({
      id: expect.any(Number),
      name: expect.any(String),
      type: expect.any(String),
      available: expect.any(Boolean),
    }));
  });

  test('retrieves a book using its ID', async ({ request }) => {
    const response = await request.get('/books/1');
    expect(response.status()).toBe(200);
    const book = (await response.json()) as { id: number; name: string; type: string; available: boolean };
    expect(book.id).toBe(1);
    expect(book.name).toBeTruthy();
    expect(book.type).toBeTruthy();
    expect(typeof book.available).toBe('boolean');
  });
});
