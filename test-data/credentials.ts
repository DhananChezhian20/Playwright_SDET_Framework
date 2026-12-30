export interface LoginCredentials {
  username: string;
  password: string;
}

export const credentials = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  } satisfies LoginCredentials,
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  } satisfies LoginCredentials,
  invalidUsername: {
    username: 'invalid_user',
    password: 'secret_sauce',
  } satisfies LoginCredentials,
  invalidPassword: {
    username: 'standard_user',
    password: 'invalid_password',
  } satisfies LoginCredentials,
} as const;
