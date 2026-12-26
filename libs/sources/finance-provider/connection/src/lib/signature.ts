import { Effect } from 'effect';

/** What somebody wrote, signed with a key only the two of us know: HMAC with SHA-256, as hexadecimal. */
export const signatureOf = (key: string, text: string): Effect.Effect<string> =>
  Effect.promise(async () => {
    const encoder = new TextEncoder();
    const secret = await crypto.subtle.importKey(
      'raw',
      encoder.encode(key),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign'],
    );
    const signature = await crypto.subtle.sign(
      'HMAC',
      secret,
      encoder.encode(text),
    );
    return [...new Uint8Array(signature)]
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  });
