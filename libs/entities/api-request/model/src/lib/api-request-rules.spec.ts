import type { ApiRequest } from './api-request';
import { apiRequestResult, apiRequestTitle } from './api-request-rules';

const apiRequest: ApiRequest = {
  id: 'demo:1',
  method: 'GET',
  path: '/v1/listings',
  keyId: 'demo:1',
  keyName: 'Somebody',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  statusCode: 200,
  milliseconds: 12,
  at: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<ApiRequest> = {}): ApiRequest => ({
  ...apiRequest,
  ...changes,
});

describe('the rules of a request', () => {
  it('has a readable title', () => {
    expect(apiRequestTitle(create())).toBe('GET /v1/listings');
  });

  it('says whose mistake it was', () => {
    expect(
      [200, 201, 404, 503].map((statusCode) =>
        apiRequestResult({ statusCode }),
      ),
    ).toEqual(['fine', 'fine', 'their-mistake', 'our-mistake']);
  });
});
