import type { ApiKey } from './api-key';
import type { ApiKeyStatus } from './api-key-options';

/** What to call one, in a list or a page title. */
export function apiKeyTitle(apiKey: ApiKey): string {
  return apiKey.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ApiKeyStatus, readonly ApiKeyStatus[]>> = {
  active: ['revoked'],
  revoked: [],
};

const OPEN: readonly ApiKeyStatus[] = [];

export function nextApiKeyStatuses({
  status,
}: Pick<ApiKey, 'status'>): readonly ApiKeyStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canApiKeyBecome(
  { status }: Pick<ApiKey, 'status'>,
  next: ApiKeyStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isApiKeyOpen({ status }: Pick<ApiKey, 'status'>): boolean {
  return OPEN.includes(status);
}

const DAY = 86_400_000;

/** Not taken back, and not too old. */
export function isApiKeyUsable(
  { status, expiresAt }: Pick<ApiKey, 'status' | 'expiresAt'>,
  now = new Date(),
): boolean {
  return (
    status === 'active' && (!expiresAt || Date.parse(expiresAt) > now.getTime())
  );
}

export function mayApiKey(
  key: Pick<ApiKey, 'status' | 'expiresAt' | 'scopes'>,
  scope: string,
  now = new Date(),
): boolean {
  return isApiKeyUsable(key, now) && key.scopes.includes(scope);
}

/** Why it can't be like this. */
export function apiKeyProblem(
  { scopes, mode, expiresAt, requestsPerMinute }: ApiKey,
  now = new Date(),
): string | undefined {
  if (!scopes.length) return 'Choose at least one thing it may do';
  if (requestsPerMinute < 1 || requestsPerMinute > 600)
    return 'Between 1 and 600 requests a minute are possible';
  if (
    mode === 'live' &&
    (!expiresAt || Date.parse(expiresAt) > now.getTime() + 366 * DAY)
  ) {
    return 'A key for real data is valid for a year at most';
  }
  return undefined;
}
