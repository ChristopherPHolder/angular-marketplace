import { readApiKey } from './read-api-key';
import { apiKeyWords, selectApiKeys } from './select-api-keys';
import type { ApiKey } from './api-key';

const apiKey: ApiKey = {
  id: 'demo:1',
  status: 'active',
  name: 'Price import',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  mode: 'test',
  hint: 'mk_test_7f…a1c4',
  scopes: ['listings.read'],
  addresses: ['203.0.113.7'],
  requestsPerMinute: 30,
  requests: 0,
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readApiKey, () => {
  it('reads what we send, and nothing else', () => {
    expect(readApiKey({ ...apiKey, surprise: true })).toEqual(apiKey);
  });

  it('refuses it without name', () => {
    expect(readApiKey({ ...apiKey, name: undefined })).toBeUndefined();
    expect(readApiKey({ ...apiKey, status: 'made-up' })).toBeUndefined();
    expect(readApiKey('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readApiKey({ ...apiKey, expiresAt: Symbol() })).toEqual(apiKey);
  });
});

describe(selectApiKeys, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...apiKey, id: `demo:${id}` }));
    const all = [apiKey, ...others];

    expect(apiKeyWords(apiKey)).toContain('Price import');
    expect(
      selectApiKeys(all, { text: 'price', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectApiKeys(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectApiKeys(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
