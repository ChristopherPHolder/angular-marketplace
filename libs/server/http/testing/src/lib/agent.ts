import { createHash, randomBytes } from 'node:crypto';
import { Answer, Answering, Client, ask } from './client';

const NOW = '2026-07-28';
/** Where a program on somebody's computer waits for them to come back. */
const RETURNS_TO = 'http://127.0.0.1:33418/callback';

interface Tokens {
  readonly access_token: string;
  readonly refresh_token: string;
}

/**
 * A program that works for somebody. It gets in the way the real ones do, and
 * knows nothing but the address of the tools: see `letIn`.
 */
export class Agent {
  constructor(
    private readonly server: Answering,
    private readonly way: { readonly token: string; readonly client: string },
    public tokens: Tokens,
  ) {}

  /** Calls a tool, without a conversation around it. */
  call(tool: string, given: object = {}) {
    return askTools(this.server, {
      tool,
      given,
      headers: { authorization: `Bearer ${this.tokens.access_token}` },
    });
  }

  /** What a program does when its token is an hour old. */
  async refresh(): Promise<Answer> {
    const answer = await sendForm(this.server, this.way.token, {
      grant_type: 'refresh_token',
      refresh_token: this.tokens.refresh_token,
      client_id: this.way.client,
    });
    if (answer.statusCode === 200) this.tokens = answer.json();
    return answer;
  }
}

/** Calls a tool as whoever the headers say. */
export async function askTools(
  server: Answering,
  {
    tool,
    given = {},
    headers,
  }: {
    readonly tool: string;
    readonly given?: object;
    readonly headers?: Readonly<Record<string, string>>;
  },
) {
  const answer = await ask(server, {
    method: 'POST',
    url: '/api/mcp',
    headers: {
      accept: 'application/json, text/event-stream',
      'mcp-protocol-version': NOW,
      'mcp-method': 'tools/call',
      'mcp-name': tool,
      ...headers,
    },
    payload: {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: tool,
        arguments: given,
        _meta: {
          'io.modelcontextprotocol/protocolVersion': NOW,
          'io.modelcontextprotocol/clientCapabilities': {},
        },
      },
    },
  });
  const { result } = answer.json();
  return {
    status: answer.statusCode,
    isRefused: result?.isError as boolean,
    said: result?.content?.[0]?.text as string,
    // Tests look into answers without a type for each of them.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    answer: result?.structuredContent as any,
  };
}

const sendForm = (
  server: Answering,
  url: string,
  fields: Readonly<Record<string, string>>,
) =>
  ask(server, {
    method: 'POST',
    url,
    payload: new URLSearchParams(fields).toString(),
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  });

/** Everything up to the page where a person decides. */
export async function startConnecting(server: Answering, name = 'A program') {
  const refused = await ask(server, { method: 'POST', url: '/api/mcp' });
  const [, about = ''] =
    /resource_metadata="([^"]+)"/.exec(
      refused.headers['www-authenticate'] ?? '',
    ) ?? [];
  const resource = (await ask(server, { url: about })).json();
  const issuer = new URL(resource.authorization_servers[0]);
  const found = await ask(server, {
    url: `/.well-known/oauth-authorization-server${issuer.pathname}`,
  });
  const endpoints = found.json();
  const introduced = await ask(server, {
    method: 'POST',
    url: endpoints.registration_endpoint,
    payload: {
      client_name: name,
      redirect_uris: [RETURNS_TO],
      token_endpoint_auth_method: 'none',
      grant_types: ['authorization_code', 'refresh_token'],
    },
  });
  const { client_id: client } = introduced.json();
  const verifier = randomBytes(32).toString('base64url');
  const question = new URLSearchParams({
    client_id: client,
    response_type: 'code',
    redirect_uri: RETURNS_TO,
    scope: 'marketplace offline_access',
    state: 'somewhere',
    resource: resource.resource,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
  });
  const sent = await ask(server, {
    url: `${endpoints.authorization_endpoint}?${question}`,
  });
  const page = new URL(sent.headers['location'] ?? '', 'http://localhost');
  return {
    /** Where the browser of the person is now. */
    page,
    asking: page.search.slice(1),
    /** What the program does once they said yes. */
    finish: async (goTo: string): Promise<Agent> => {
      const answer = await sendForm(server, endpoints.token_endpoint, {
        grant_type: 'authorization_code',
        code: new URL(goTo).searchParams.get('code') ?? '',
        redirect_uri: RETURNS_TO,
        client_id: client,
        code_verifier: verifier,
        resource: resource.resource,
      });
      return new Agent(
        server,
        { token: endpoints.token_endpoint, client },
        answer.json(),
      );
    },
  };
}

/** Somebody lets a program work for them, on the page that asks. */
export async function letIn(server: Answering, person: Client, name?: string) {
  const { asking, finish } = await startConnecting(server, name);
  const answer = await person.post('/api/connections', {
    asking,
    isAllowed: true,
  });
  return finish(answer.json().goTo);
}
