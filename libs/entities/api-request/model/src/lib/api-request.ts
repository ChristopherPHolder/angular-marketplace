import type { ApiRequestMethod } from './api-request-options';

/** One request, whichever source it comes from. */
export interface ApiRequest {
  /** With its source: `demo:12`. */
  readonly id: string;

  readonly method: ApiRequestMethod;
  readonly path: string;
  readonly keyId: string;
  readonly keyName: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly statusCode: number;
  /** In milliseconds. */
  readonly milliseconds: number;
  readonly question?: Readonly<Record<string, unknown>>;
  readonly answer?: Readonly<Record<string, unknown>>;
  readonly problem?: string;
  readonly at: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ApiRequestDraft = Omit<ApiRequest, 'id' | 'keyName' | 'ownerName'>;
