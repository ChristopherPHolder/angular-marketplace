import { ApiError } from '@marketplace/core/api/util';
import type {
  IdentityProviderInputs,
  IdentityProviderRecords,
  IdentityProviderResource,
} from './identity-provider-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://identity.invalid/tenants';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

interface List<T> {
  readonly totalResults: number;
  readonly Resources: readonly T[];
}

/** What they hand out when a password is right. */
export interface Tokens {
  /** Who it is, readable with `readClaims()`. */
  readonly id_token: string;
  /** Keeps somebody signed in there, until we give it back. */
  readonly refresh_token?: string;
}

/**
 * Lists count from 1 and say how many there are in all. Signing in is a form, as
 * everywhere, and answers with tokens.
 */
export class IdentityProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends IdentityProviderResource>(
    resource: R,
  ): Promise<readonly IdentityProviderRecords[R][]> {
    const found: IdentityProviderRecords[R][] = [];
    let total = Infinity;
    while (found.length < total) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?startIndex=${found.length + 1}&count=50`,
      );
      const { Resources, totalResults } = (await response.json()) as List<
        IdentityProviderRecords[R]
      >;
      if (!Resources.length) break;
      found.push(...Resources);
      total = totalResults;
    }
    return found;
  }

  async one<R extends IdentityProviderResource>(
    resource: R,
    id: string,
  ): Promise<IdentityProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof IdentityProviderInputs>(
    resource: R,
    input: IdentityProviderInputs[R],
  ): Promise<IdentityProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof IdentityProviderInputs>(
    resource: R,
    id: string,
    input: IdentityProviderInputs[R],
  ): Promise<IdentityProviderRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  /**
   * `undefined` when the two don't match. They don't say which one was wrong.
   * @param username an email address, or the id somebody has with us
   */
  async signIn(
    username: string,
    password: string,
    scope = 'openid offline_access',
  ): Promise<Tokens | undefined> {
    const form = new URLSearchParams({
      grant_type: 'password',
      scope,
      username,
      password,
    });
    try {
      const response = await this.send('POST', `/${this.market}/token`, form);
      return (await response.json()) as Tokens;
    } catch (error) {
      if (error instanceof ApiError && error.message === 'invalid_grant')
        return undefined;
      throw error;
    }
  }

  /** From now on, this token opens nothing. */
  async revoke(token: string): Promise<void> {
    await this.send(
      'POST',
      `/${this.market}/revoke`,
      new URLSearchParams({ token }),
    );
  }

  private path(resource: IdentityProviderResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends IdentityProviderResource>(
    response: Response,
  ): Promise<IdentityProviderRecords[R]> {
    const answer = (await response.json()) as IdentityProviderRecords[R];
    return answer;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 5) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        detail?: string;
        error?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.detail ??
          answer.error ??
          'The identity provider refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    const isForm = body instanceof URLSearchParams;
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Bearer ${this.reach.key}`,
        ...(isForm || body === undefined
          ? {}
          : { 'Content-Type': 'application/scim+json' }),
      },
      ...(body !== undefined && { body: isForm ? body : JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The identity provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
