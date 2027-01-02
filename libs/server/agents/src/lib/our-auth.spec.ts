import { createHash, generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { memoryStorage } from '@marketplace/toolkit/storage';
import { makeAuth } from './our-auth';

const ORIGIN = 'https://market.example';
const HOME = 'https://assistant.example';
const PROGRAM = `${HOME}/client.json`;
const BACK = `${HOME}/callback`;
const TOKENS = `${ORIGIN}/api/auth/oauth2/token`;

const base64 = (value: unknown) =>
  Buffer.from(JSON.stringify(value)).toString('base64url');

/** A program with an address of its own that signs what it asks for, as ChatGPT does. */
function createProgram() {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
  });
  const key = { ...publicKey.export({ format: 'jwk' }), kid: 'a', use: 'sig' };
  const documents: Readonly<Record<string, unknown>> = {
    [PROGRAM]: {
      client_id: PROGRAM,
      client_uri: HOME,
      client_name: 'Assistant',
      redirect_uris: [BACK],
      token_endpoint_auth_method: 'private_key_jwt',
      token_endpoint_auth_methods_supported: ['none', 'private_key_jwt'],
      token_endpoint_auth_signing_alg: 'RS256',
      grant_types: ['authorization_code', 'refresh_token'],
      response_types: ['code'],
      jwks_uri: `${HOME}/jwks.json`,
    },
    [`${HOME}/jwks.json`]: { keys: [{ ...key, alg: 'RS256' }] },
  };
  return {
    fetchClient: async (address: string | URL | Request) =>
      Response.json(documents[`${address}`]),
    proof: () => {
      const now = Math.floor(Date.now() / 1000);
      const claims = {
        iss: PROGRAM,
        sub: PROGRAM,
        aud: TOKENS,
        iat: now,
        exp: now + 60,
        jti: randomUUID(),
      };
      const said = `${base64({ alg: 'RS256', kid: 'a' })}.${base64(claims)}`;
      const signature = sign('sha256', Buffer.from(said), privateKey);
      return `${said}.${signature.toString('base64url')}`;
    },
  };
}

describe(makeAuth, () => {
  it('lets a program in that signs what it asks for, and takes each signature once', async () => {
    const { fetchClient, proof } = createProgram();
    const auth = makeAuth({
      origin: ORIGIN,
      storage: memoryStorage(),
      secret: 'a-secret-for-the-tests-and-nothing-else',
      lasts: 3600,
      isWorking: async () => true,
      fetchClient,
    });
    const verifier = 'v'.repeat(50);
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    const ask = new URL(`${ORIGIN}/api/auth/oauth2/authorize`);
    ask.search = `${new URLSearchParams({
      response_type: 'code',
      client_id: PROGRAM,
      redirect_uri: BACK,
      scope: 'marketplace offline_access',
      state: 'one',
      resource: `${ORIGIN}/api/mcp`,
      code_challenge_method: 'S256',
      code_challenge: challenge,
    })}`;
    const { headers } = await auth.handler(new Request(ask));
    const page = new URL(headers.get('location') ?? '', ORIGIN);
    const asking = page.search.slice(1);
    const back = new URL(await auth.answer(asking, 'somebody', 'session-1'));

    const exchange = (values: Record<string, string>) =>
      auth.handler(
        new Request(TOKENS, {
          method: 'POST',
          body: new URLSearchParams({
            client_id: PROGRAM,
            client_assertion_type:
              'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
            ...values,
          }),
        }),
      );
    const once = proof();
    const given = await exchange({
      grant_type: 'authorization_code',
      code: back.searchParams.get('code') ?? '',
      redirect_uri: BACK,
      code_verifier: verifier,
      client_assertion: once,
    });
    const { refresh_token = '' } = await given.json();
    const refresh = (client_assertion: string) =>
      exchange({
        grant_type: 'refresh_token',
        refresh_token,
        client_assertion,
      });

    expect(given.status).toBe(200);
    expect((await refresh(once)).status).toBe(400);
    expect((await refresh(proof())).status).toBe(200);
  });
});
