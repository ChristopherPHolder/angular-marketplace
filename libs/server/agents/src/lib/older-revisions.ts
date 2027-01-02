import { Effect, Option, Schema } from 'effect';
import { Headers, HttpServerRequest, HttpServerResponse } from 'effect/http';
import { sayInJson } from '@marketplace/server/http';

/** The revision of the protocol where each request stands alone. */
export const NEWEST = '2026-07-28';
/**
 * Those before it start with a handshake. Most programs speak one of them, the
 * latest first.
 */
const OLDER = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
/** What they may ask for after it. It means the same in every revision. */
const SAME_SINCE = ['tools/list', 'tools/call'];
const METHOD_NOT_FOUND = -32601;

const Message = Schema.fromJsonString(
  Schema.Struct({
    jsonrpc: Schema.Literal('2.0'),
    id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Finite])),
    method: Schema.String,
    params: Schema.optionalKey(Schema.Record(Schema.String, Schema.Json)),
  }),
);

export interface About {
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly instructions: string;
}

/**
 * Lets programs in that speak an older revision of the protocol. A handshake
 * only says what is always the same here, so nobody has to remember it: no
 * session is opened, and what comes after is answered like a request of the
 * newest revision. That way it also works on a server that is gone after each
 * answer.
 */
export const forOlderPrograms = (about: About) =>
  Effect.fnUntraced(function* <E, R>(
    answer: Effect.Effect<HttpServerResponse.HttpServerResponse, E, R>,
  ) {
    const request = yield* HttpServerRequest.HttpServerRequest;
    const { method, headers } = request;
    if (method !== 'POST' || headers['mcp-protocol-version'] === NEWEST) {
      return yield* answer;
    }
    const text = yield* Effect.option(request.text);
    if (Option.isNone(text)) return sayInJson(413, 'That is too much at once');
    const read = Schema.decodeUnknownOption(Message)(text.value);
    if (Option.isNone(read)) return sayInJson(400, 'This is no message');
    const { id, method: asked, params = {} } = read.value;

    // Only a message with an id wants an answer.
    if (id === undefined) return HttpServerResponse.empty({ status: 202 });
    if (asked === 'initialize') {
      const { instructions, ...serverInfo } = about;
      const wanted = `${params['protocolVersion']}`;
      return say(id, {
        result: {
          protocolVersion: OLDER.includes(wanted) ? wanted : OLDER[0],
          capabilities: { tools: {} },
          serverInfo,
          instructions,
        },
      });
    }
    if (asked === 'ping') return say(id, { result: {} });
    if (!SAME_SINCE.includes(asked)) {
      const error = { code: METHOD_NOT_FOUND, message: 'Method not found' };
      return say(id, { error });
    }
    return yield* Effect.provideService(
      answer,
      HttpServerRequest.HttpServerRequest,
      inTheNewest(request, { id, method: asked, params }),
    );
  });

const say = (id: string | number, said: object) =>
  HttpServerResponse.jsonUnsafe({ jsonrpc: '2.0', id, ...said });

/** The same question, the way the newest revision asks it. */
function inTheNewest(
  request: HttpServerRequest.HttpServerRequest,
  {
    id,
    method,
    params,
  }: {
    readonly id: string | number;
    readonly method: string;
    readonly params: Readonly<Record<string, Schema.Json>>;
  },
): HttpServerRequest.HttpServerRequest {
  const _meta = {
    'io.modelcontextprotocol/protocolVersion': NEWEST,
    'io.modelcontextprotocol/clientCapabilities': {},
  };
  const { name } = params;
  const url = Option.getOrThrow(HttpServerRequest.toURL(request));
  // About the question as it came. Some programs also make up a session.
  const headers = Headers.removeMany(request.headers, [
    'content-length',
    'transfer-encoding',
    'mcp-session-id',
  ]);
  return HttpServerRequest.fromWeb(
    new Request(url, {
      method: 'POST',
      headers: {
        ...headers,
        'mcp-protocol-version': NEWEST,
        'mcp-method': method,
        ...(typeof name === 'string' && { 'mcp-name': name }),
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id,
        method,
        params: { ...params, _meta },
      }),
    }),
  );
}
