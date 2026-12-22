import { AddressInfo } from 'node:net';
import { Express } from 'express';
import { onTestFinished } from 'vitest';

/** A browser as far as our server can tell: it keeps cookies and sends the token back. */
export interface Client {
  get(path: string): Promise<Response>;
  send(method: string, path: string, body?: unknown): Promise<Response>;
  readonly cookies: Map<string, string>;
}

/** The real server on a free port, until the test is over. */
export async function startServer(app: Express): Promise<() => Client> {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  onTestFinished(() => {
    server.closeAllConnections();
    server.close();
  });
  const { port } = server.address() as AddressInfo;
  return () => createClient(`http://127.0.0.1:${port}`);
}

function createClient(origin: string): Client {
  const cookies = new Map<string, string>();

  async function ask(path: string, init: RequestInit = {}): Promise<Response> {
    const cookie = [...cookies].map((pair) => pair.join('=')).join('; ');
    const response = await fetch(origin + path, {
      ...init,
      headers: { ...init.headers, ...(cookie ? { cookie } : {}) },
    });
    for (const one of response.headers.getSetCookie()) {
      const [, name = '', value = ''] = /^([^=]+)=([^;]*)/.exec(one) ?? [];
      if (value) cookies.set(name, value);
      else cookies.delete(name);
    }
    return response;
  }

  return {
    cookies,
    get: (path) => ask(path),
    send: (method, path, body) =>
      ask(path, {
        method,
        headers: {
          'content-type': 'application/json',
          'x-xsrf-token': cookies.get('XSRF-TOKEN') ?? '',
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
  };
}
