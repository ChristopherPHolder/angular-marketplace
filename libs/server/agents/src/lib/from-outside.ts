import type { AuthOptions } from './our-auth';

type Fetch = NonNullable<AuthOptions['fetchClient']>;

const LONGEST = 20_000;
const MOST_REDIRECTS = 3;

/** It looks up the address itself, so a name can't lead into our own network. */
export const throughNode = async (): Promise<Fetch> =>
  (await import('@better-auth/cimd/node')).fetchClientMetadataResource;

/**
 * A file from an address somebody else chose: only over https, never from our
 * own network, and no larger than `most` bytes. Fails for everything else.
 * @param staysUp whether this is a server of our own, and not a Worker, which
 * has no network that a name could lead into
 */
export async function fileFrom(
  address: string,
  most: number,
  staysUp: boolean,
): Promise<Buffer> {
  const ask: Fetch = staysUp ? await throughNode() : fetch;
  const signal = AbortSignal.timeout(LONGEST);
  let url = new URL(address);
  for (let redirects = 0; redirects <= MOST_REDIRECTS; redirects++) {
    if (url.protocol !== 'https:') throw new Error('Only over https');
    const answer = await ask(url, { redirect: 'manual', signal });
    const next = answer.headers.get('location');
    if (answer.status >= 300 && answer.status < 400 && next) {
      await answer.body?.cancel();
      url = new URL(next, url);
      continue;
    }
    if (!answer.ok) throw new Error(`It answered ${answer.status}`);
    return await upTo(most, answer);
  }
  throw new Error('It sends us from one place to the next');
}

async function upTo(most: number, { body }: Response): Promise<Buffer> {
  const parts: Uint8Array[] = [];
  let size = 0;
  for await (const part of body ?? []) {
    size += part.length;
    // Leaving the loop ends the request too.
    if (size > most) throw new Error('It is too large');
    parts.push(part);
  }
  return Buffer.concat(parts);
}
