import type { ApiKeyMode, ApiKeyStatus } from './api-key-options';

/** One api key, whichever source it comes from. */
export interface ApiKey {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ApiKeyStatus;
  readonly name: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly appId?: string;
  readonly appName?: string;
  readonly mode: ApiKeyMode;
  readonly hint: string;
  readonly scopes: readonly string[];
  readonly addresses: readonly string[];
  readonly requestsPerMinute: number;
  readonly requests: number;
  readonly createdAt: string;
  readonly expiresAt?: string;
  readonly lastUsedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ApiKeyDraft = Omit<
  ApiKey,
  | 'id'
  | 'ownerName'
  | 'appName'
  | 'hint'
  | 'requests'
  | 'createdAt'
  | 'lastUsedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `active`. */
  readonly status?: ApiKeyStatus;
};
