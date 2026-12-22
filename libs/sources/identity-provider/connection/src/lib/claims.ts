/** What the identity provider says about somebody who just signed in. */
export interface Claims {
  /** Their id there. */
  readonly sub: string;
  readonly name: string;
  readonly email: string;
  /** The id this person has everywhere else, once somebody told them. */
  readonly external_id?: string;
  readonly permissions?: readonly string[];
  readonly org_name?: string;
  readonly seller_id?: string;
}

/**
 * Reads the middle one of three parts. We got the token from them directly and not
 * through a browser, so there is no need to check who signed it.
 */
export function readClaims(token: string): Claims {
  const [, middle = ''] = token.split('.');
  const bytes = Uint8Array.from(
    atob(middle.replaceAll('-', '+').replaceAll('_', '/')),
    (one) => one.charCodeAt(0),
  );
  return JSON.parse(new TextDecoder().decode(bytes)) as Claims;
}

/** For the stand-in, which has nothing to sign with. */
export function writeClaims(claims: Claims): string {
  return [{ alg: 'none' }, claims, {}].map(packed).join('.');
}

function packed(part: object): string {
  const bytes = new TextEncoder().encode(JSON.stringify(part));
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
}
