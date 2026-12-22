import { ApiError } from './api-error';

describe(ApiError, () => {
  it('is temporary when nobody answered', () => {
    expect(new ApiError(0, 'Offline').isTemporary).toBe(true);
  });

  it('is temporary when the server is busy', () => {
    expect(new ApiError(503, 'Unavailable').isTemporary).toBe(true);
  });

  it('is final when the request was wrong', () => {
    expect(new ApiError(400, 'Bad request').isTemporary).toBe(false);
  });

  it('knows when something does not exist', () => {
    expect(new ApiError(404, 'Not found').isMissing).toBe(true);
  });
});
