import { ApiError } from '@marketplace/core/api/util';
import { toAuthenticationError } from './authentication-error';

describe(toAuthenticationError, () => {
  it('does not tell a wrong password from an unknown account', () => {
    const wrongPassword = toAuthenticationError(new ApiError(401, 'Password'));
    const noAccount = toAuthenticationError(new ApiError(404, 'No account'));

    expect(wrongPassword).toEqual(noAccount);
    expect(wrongPassword.message).toBe('wrong-credentials');
  });

  it('knows when somebody tried too often', () => {
    expect(toAuthenticationError(new ApiError(429, 'Slow down'))).toMatchObject(
      { problem: 'too-many-attempts' },
    );
  });

  it("doesn't blame the password when the backend is down", () => {
    expect(toAuthenticationError(new ApiError(0, 'Offline'))).toMatchObject({
      problem: 'unavailable',
    });
  });
});
