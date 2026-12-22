import { readApiRequest } from './read-api-request';
import { apiRequestWords, selectApiRequests } from './select-api-requests';
import type { ApiRequest } from './api-request';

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

describe(readApiRequest, () => {
  it('reads what we send, and nothing else', () => {
    expect(readApiRequest({ ...apiRequest, surprise: true })).toEqual(
      apiRequest,
    );
  });

  it('refuses it without method', () => {
    expect(
      readApiRequest({ ...apiRequest, method: undefined }),
    ).toBeUndefined();

    expect(readApiRequest('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readApiRequest({ ...apiRequest, question: Symbol() })).toEqual(
      apiRequest,
    );
  });
});

describe(selectApiRequests, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...apiRequest, id: `demo:${id}` }));
    const all = [apiRequest, ...others];

    expect(apiRequestWords(apiRequest)).toContain('/v1/listings');
    expect(
      selectApiRequests(all, {
        text: '/v1/listings',
        sort: '-id',
        pageSize: 3,
      }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectApiRequests(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectApiRequests(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
