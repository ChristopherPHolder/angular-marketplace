import type { ApiKey } from './api-key';
import {
  apiKeyProblem,
  canApiKeyBecome,
  isApiKeyOpen,
  isApiKeyUsable,
  mayApiKey,
  nextApiKeyStatuses,
} from './api-key-rules';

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
const create = (changes: Partial<ApiKey> = {}): ApiKey => ({
  ...apiKey,
  ...changes,
});

describe('the rules of an api key', () => {
  it('goes from active only where it may', () => {
    const one = create({ status: 'active' });

    expect(nextApiKeyStatuses(one)).toEqual(['revoked']);
    expect(canApiKeyBecome(one, 'revoked')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isApiKeyOpen(create({ status: 'active' }))).toBe(false);
    expect(isApiKeyOpen(create({ status: 'revoked' }))).toBe(false);
  });

  const now = new Date('2026-03-09T12:00:00Z');

  it('works until it is taken back or too old', () => {
    const key = create({
      status: 'active',
      scopes: ['orders.read'],
      expiresAt: '2026-04-01T00:00:00Z',
    });

    expect(mayApiKey(key, 'orders.read', now)).toBe(true);
    expect(mayApiKey(key, 'orders.write', now)).toBe(false);
    expect(isApiKeyUsable({ ...key, status: 'revoked' }, now)).toBe(false);
    expect(isApiKeyUsable(key, new Date('2026-04-02T00:00:00Z'))).toBe(false);
  });

  it('has an end when it opens real data', () => {
    const key = create({
      mode: 'live',
      scopes: ['orders.read'],
      requestsPerMinute: 60,
    });

    expect(apiKeyProblem(key, now)).toBe(
      'A key for real data is valid for a year at most',
    );
    expect(
      apiKeyProblem({ ...key, expiresAt: '2026-12-01T00:00:00Z' }, now),
    ).toBeUndefined();
    expect(apiKeyProblem({ ...key, mode: 'test' }, now)).toBeUndefined();
    expect(apiKeyProblem({ ...key, scopes: [] }, now)).toBe(
      'Choose at least one thing it may do',
    );
  });
});
