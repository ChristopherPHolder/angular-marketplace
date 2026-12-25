import { Effect } from 'effect';
import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
  SourceError,
  secondsIn,
} from '@marketplace/core/sources/util';
import type {
  IdentityProviderInputs,
  IdentityProviderRecords,
} from './identity-provider-records';

interface Listed {
  readonly totalResults: number;
  readonly Resources: readonly unknown[];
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
export class IdentityProviderAccount extends ProviderRecords<
  IdentityProviderRecords,
  IdentityProviderInputs
> {
  readonly provider = 'identity provider';
  protected readonly address = 'https://identity.invalid/tenants';
  protected readonly firstPage = 'startIndex=1&count=50';
  protected override readonly contentType = 'application/scim+json';

  protected headersOf(key: string) {
    return { Authorization: `Bearer ${key}` };
  }

  protected reasonIn({ detail, error }: { detail?: string; error?: string }) {
    return detail ?? error;
  }

  protected pageIn(
    { Resources: items, totalResults }: Listed,
    { before, ask }: PageRequest,
  ): ProviderPage<unknown> {
    const count = before + items.length;
    const isMore = items.length > 0 && count < totalResults;
    return { items, next: isMore && ask(`startIndex=${count + 1}&count=50`) };
  }

  protected override pauseIn(response: ProviderResponse): number {
    return secondsIn(response, 5);
  }

  /**
   * `undefined` when the two don't match. They don't say which one was wrong.
   * @param username an email address, or the id somebody has with us
   */
  signIn(
    username: string,
    password: string,
    scope = 'openid offline_access',
  ): Effect.Effect<Tokens | undefined, SourceError> {
    const form = new URLSearchParams({
      grant_type: 'password',
      scope,
      username,
      password,
    });
    return this.ask<Tokens>('POST', `/${this.market}/token`, form).pipe(
      Effect.catchIf(
        ({ message }) => message === 'invalid_grant',
        () => Effect.undefined,
      ),
    );
  }

  /** From now on, this token opens nothing. */
  revoke(token: string): Effect.Effect<void, SourceError> {
    const form = new URLSearchParams({ token });
    return Effect.asVoid(this.send('POST', `/${this.market}/revoke`, form));
  }
}
