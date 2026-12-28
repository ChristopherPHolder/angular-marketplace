import { ByteSize, Effect, Layer } from 'effect';
import { McpProtocol, McpServer } from 'effect/ai';
import {
  HttpIncomingMessage,
  HttpRouter,
  HttpServerRequest,
  HttpServerResponse,
} from 'effect/http';
import { KB, StaysUp } from '@marketplace/server/http';
import { NewMarkets } from '@marketplace/server/publishing';
import {
  CurrentVisitor,
  Sessions,
  visitorOf,
} from '@marketplace/server/session';
import { marketToolHandlers, marketTools } from './market-tools';

/** Where an agent finds the marketplace. */
export const AGENTS_ADDRESS = '/api/mcp';

/** As much as the studio may save at once. */
const MOST = ByteSize.bytes(512 * KB);

const KEY = /^Bearer\s+(\S+)$/i;

const INSTRUCTIONS = `Sets up a market of this marketplace, in the name of the person who made your key and with their permissions.

A new market is closed: only the people who run markets see it. Every change goes to a draft, and the answer says where a person looks at it (\`page\`). Nothing reaches anybody else before \`publish_market\`, so call that only after the person looked and said yes.

Decide with the person, in this order, and change a few sections at a time:
1. name, language, currency
2. frame, frameOptions, interactions: how it feels
3. theme: colors and letters
4. catalog, things: what it sells
5. selling: how it sells
6. modules, rules: what it can do
7. navigation: the menu
8. pages: what stands where
9. texts, translations: its words

Read a section with \`get_market\` before you change it: a section is replaced as a whole. \`describe_section\` says what it may hold. Every answer has the \`revision\` the next change needs, and \`problems\` that keep a draft from being published.`;

/**
 * Only for a program that somebody gave a key: `Authorization: Bearer <key>`.
 * A browser never sends one by itself, so no other site can ask in somebody's
 * name.
 */
const WithKey = HttpRouter.middleware<{ provides: CurrentVisitor }>()(
  Effect.gen(function* () {
    const sessions = yield* Sessions;
    return (answer) =>
      Effect.gen(function* () {
        const { headers } = yield* HttpServerRequest.HttpServerRequest;
        const [, key] = KEY.exec(headers['authorization'] ?? '') ?? [];
        const session = yield* sessions.findForAgent(key);
        if (!session) {
          return HttpServerResponse.jsonUnsafe(
            { message: 'This needs the key somebody made for an agent' },
            { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } },
          );
        }
        return yield* Effect.provideService(
          answer,
          CurrentVisitor,
          visitorOf(session),
        );
      }).pipe(Effect.provideService(HttpIncomingMessage.MaxBodySize, MOST));
  }),
).layer;

const about = {
  name: 'marketplace',
  version: '1.0.0',
  description: 'Sets up and changes the markets of this marketplace',
  instructions: INSTRUCTIONS,
  path: AGENTS_ADDRESS,
  registrations: McpServer.toolkit(marketTools),
} as const;

/**
 * `/api/mcp`: what the studio does to a market, for an agent that speaks the
 * Model Context Protocol. A server that is gone after each request can't keep
 * a conversation, so there only the revision of the protocol without one
 * works.
 */
export const agentRoutes = Layer.unwrap(
  Effect.map(StaysUp, (staysUp) =>
    staysUp
      ? McpServer.layerHttp({
          ...about,
          protocols: [
            McpProtocol.v2026_07_28,
            McpProtocol.v2025_11_25,
            McpProtocol.v2025_06_18,
            McpProtocol.v2025_03_26,
            McpProtocol.v2024_11_05,
          ],
        })
      : McpServer.layerHttpRequestScoped({
          ...about,
          protocols: [McpProtocol.v2026_07_28],
        }),
  ),
).pipe(
  Layer.provide(WithKey),
  Layer.provide(marketToolHandlers),
  Layer.provide(NewMarkets.layer),
  // Only what is written here could be wrong, never what somebody sends.
  Layer.orDie,
);
