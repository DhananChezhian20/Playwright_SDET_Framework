export function uniqueValue(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function checkoutDetails(): {
  firstName: string;
  lastName: string;
  postalCode: string;
} {
  return {
    firstName: 'Senior',
    lastName: 'Automation',
    postalCode: '12345',
  };
}
