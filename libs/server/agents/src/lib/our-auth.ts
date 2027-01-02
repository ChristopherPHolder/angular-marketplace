import { cimd } from '@better-auth/cimd';
import { mcp, requireMcpAuth } from '@better-auth/mcp';
import { APIError } from 'better-auth/api';
import { makeSignature } from 'better-auth/crypto';
import { betterAuth } from 'better-auth/minimal';
import { jwt } from 'better-auth/plugins/jwt';
import type { Storage } from '@marketplace/toolkit/storage';
import { AGENTS_ADDRESS, AUTH_ADDRESS, CONNECT_PAGE } from './addresses';
import { keptIn } from './kept-in-storage';

/** The one thing a program can ask for: to do what the person may do. */
const SCOPE = 'marketplace';
const HOUR = 60 * 60;

export interface AuthOptions {
  /** Where people and programs reach this server. */
  readonly origin: string;
  readonly storage: Storage;
  readonly secret: string;
  /** How many seconds somebody lets a program in for. */
  readonly lasts: number;
  /** Whether nobody took it away again. */
  readonly isWorking: (agent: string) => Promise<boolean>;
  /**
   * Asks a program for its name where it says it is at home. Without it, every
   * program introduces itself.
   */
  readonly fetchClient?: Parameters<
    typeof cimd
  >[0]['fetchClientMetadataResource'];
}

export type OurAuth = ReturnType<typeof makeAuth>;

/**
 * Better Auth, as the one who lets programs in (OAuth 2.1, the way the Model
 * Context Protocol wants it). It knows nobody by itself: who somebody is, the
 * sessions of the marketplace say. So no browser ever gets a cookie of it, and
 * whoever is asked comes to our own page first.
 */
export function makeAuth({
  origin,
  storage,
  secret,
  lasts,
  isWorking,
  fetchClient,
}: AuthOptions) {
  const resource = `${origin}${AGENTS_ADDRESS}`;
  const auth = betterAuth({
    appName: 'Marketplace',
    baseURL: origin,
    basePath: AUTH_ADDRESS,
    secret,
    database: keptIn(storage),
    session: {
      expiresIn: lasts,
      additionalFields: {
        /** The session of ours that the program works in. */
        agent: { type: 'string', required: false, input: false },
      },
    },
    // Ours count for every server together. See `authRoutes`.
    rateLimit: { enabled: false },
    advanced: { ipAddress: { disableIpTracking: true } },
    telemetry: { enabled: false },
    disabledPaths: ['/token'],
    onAPIError: { errorURL: `${origin}${CONNECT_PAGE}` },
    plugins: [
      jwt({ disableSettingJwtHeader: true }),
      mcp({
        resource,
        loginPage: CONNECT_PAGE,
        consentPage: CONNECT_PAGE,
        scopes: [SCOPE, 'offline_access'],
        grantTypes: ['authorization_code', 'refresh_token'],
        accessTokenExpiresIn: HOUR,
        refreshTokenExpiresIn: lasts,
        // Programs that don't have an address of their own yet.
        allowDynamicClientRegistration: true,
        allowUnauthenticatedClientRegistration: true,
        allowPublicClientPrelogin: true,
        postLogin: {
          page: CONNECT_PAGE,
          shouldRedirect: () => false,
          // Each yes is for one session of ours, and is asked for each time.
          consentReferenceId: ({ session }) => `${session['agent']}`,
        },
        customAccessTokenClaims: async ({ referenceId = '' }) => {
          if (await isWorking(referenceId)) return { agent: referenceId };
          throw new APIError('BAD_REQUEST', {
            error: 'invalid_grant',
            error_description: 'Somebody took the access away',
          });
        },
      }),
      ...(fetchClient
        ? [
            cimd({
              fetchClientMetadataResource: fetchClient,
              metadataProfile: 'mcp-2026-07-28',
            }),
          ]
        : []),
    ],
  });

  return {
    handler: auth.handler,

    /**
     * A program introduces itself. Those that wait for an answer on the
     * computer of the person should say that they do, and older ones don't.
     */
    introduce: async (request: Request): Promise<Response> => {
      const said = await request.text();
      return auth.handler(
        new Request(request.url, {
          method: 'POST',
          headers: request.headers,
          body: withItsKind(said),
        }),
      );
    },

    /**
     * Who a request works for, by the session of ours in its token. Otherwise
     * the answer that tells a program where to ask for one.
     */
    agentOf: async (request: Request): Promise<string | Response> => {
      let agent = '';
      const answer = await requireMcpAuth(
        auth,
        (_, claims) => {
          agent = `${claims['agent'] ?? ''}`;
          return new Response();
        },
        { resource, requiredScopes: [SCOPE] },
      )(request);
      return agent || answer;
    },

    /**
     * What a program says about itself. Fails for a question that is not from
     * us, or too old.
     * @param asking the address somebody came to the page with, as it is signed
     */
    whoAsks: async (asking: string) => {
      const asked = new URLSearchParams(asking);
      const client = await auth.api.getOAuthClientPublicPrelogin({
        body: {
          client_id: asked.get('client_id') ?? '',
          oauth_query: asking,
        },
      });
      const returnsTo = new URL(asked.get('redirect_uri') ?? '');
      return {
        name: client.client_name ?? '',
        // An app on the computer has no host, only a name of its own.
        returnsTo: returnsTo.host || returnsTo.protocol,
      };
    },

    /**
     * Tells the program what the person decided.
     * @param person the same one each time, without saying who
     * @param agent the session of ours it may work in. Without one, they said no
     * @returns where the browser goes now
     */
    answer: async (
      asking: string,
      person: string,
      agent?: string,
    ): Promise<string> => {
      const { internalAdapter, authCookies } = await auth.$context;
      const email = `${person}@people.invalid`;
      const user =
        (await internalAdapter.findUserByEmail(email))?.user ??
        (await internalAdapter.createUser(
          { email, name: person, emailVerified: false },
          { method: 'marketplace' },
        ));
      const { token } = await internalAdapter.createSession(
        user.id,
        false,
        { agent },
        true,
      );
      const signed = `${token}.${await makeSignature(token, secret)}`;
      const { name } = authCookies.sessionToken;
      const { url } = await auth.api.oauth2Consent({
        body: { accept: agent !== undefined, oauth_query: asking },
        headers: new Headers({
          origin,
          accept: 'application/json',
          cookie: `${name}=${encodeURIComponent(signed)}`,
        }),
      });
      if (!agent) await internalAdapter.deleteSession(token);
      return url;
    },
  };
}

const ON_THEIR_COMPUTER = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])[:/]/;

function withItsKind(said: string): string {
  try {
    const program = JSON.parse(said) as Record<string, unknown>;
    const { application_type: kind, redirect_uris: addresses } = program;
    const waitsThere =
      Array.isArray(addresses) &&
      addresses.every((one) => ON_THEIR_COMPUTER.test(`${one}`));
    return !kind && waitsThere
      ? JSON.stringify({ ...program, application_type: 'native' })
      : said;
  } catch {
    // Better Auth says what is wrong with it.
    return said;
  }
}
