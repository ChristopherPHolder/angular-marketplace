import {
  Asked,
  DEMO_KEY,
  Row,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstUsers, newAccount } from './users';
import { ACCOUNTS } from '@marketplace/sources/made-up/world';
import { writeClaims } from './claims';
import type { Account } from './users';

/**
 * Stands in for the identity provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class IdentityProviderInMemory extends StandIn {
  protected readonly provider = 'identity-provider';
  protected readonly start = '/tenants/';
  protected readonly kinds = {
    users: {
      prefix: '',
      first: firstUsers,
      fresh: newAccount,
    },
  };
  /** Who is signed in, by the token that keeps them there. */
  private readonly tokens = new Set<string>();
  private handedOut = 0;

  protected isKnown({ request }: Asked) {
    return request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const from = Number(url.searchParams.get('startIndex') ?? 1) - 1;
    const count = Number(url.searchParams.get('count') ?? 50);
    return Response.json({
      totalResults: rows.length,
      Resources: rows.slice(from, from + count),
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ detail: message }, { status });
  }

  protected override async serve(
    asked: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const { request, resource } = asked;
    const isForm = ['token', 'revoke'].includes(resource);
    if (!shelf || request.method !== 'POST' || !isForm)
      return super.serve(asked, shelf);
    const form = new URLSearchParams(await request.text());
    if (resource === 'token') return this.signIn(form, shelf);
    this.tokens.delete(form.get('token') ?? '');
    return Response.json({});
  }

  private signIn(form: URLSearchParams, shelf: Shelf): Response {
    const username = form.get('username') ?? '';
    const users = shelf.rowsOf('users', this.kinds.users).values();
    const accounts = [...users] as unknown as readonly Account[];
    const account = accounts.find(({ id, userName }) =>
      [userName, id, `demo:${id}`].includes(username),
    );
    // Any password will do: there is nothing to protect.
    if (account?.status !== 'ACTIVE' || !form.get('password')) {
      return Response.json({ error: 'invalid_grant' }, { status: 400 });
    }
    const { id, displayName: name, userName: email } = account;
    const known = ACCOUNTS.find((one) => one.id === `demo:${id}`);
    const id_token = writeClaims({
      sub: id,
      name,
      email,
      ...(shelf
        .books('users')
        .world.people.some((one) => one.id === `demo:${id}`) && {
        external_id: `demo:${id}`,
      }),
      ...(known && {
        permissions: known.permissions,
        org_name: known.organization,
        seller_id: known.sellerId,
      }),
    });
    if (!form.get('scope')?.includes('offline_access'))
      return Response.json({ id_token });
    const refresh_token = `refresh-${++this.handedOut}`;
    this.tokens.add(refresh_token);
    return Response.json({ id_token, refresh_token });
  }
}
