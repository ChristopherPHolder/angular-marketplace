import {
  FastifyInstance,
  InjectOptions,
  LightMyRequestResponse,
} from 'fastify';

type Answer = Promise<LightMyRequestResponse>;

/** A browser as far as our server can tell: it keeps cookies and sends the token back. */
export class Client {
  readonly cookies: Record<string, string> = {};

  constructor(
    private readonly app: FastifyInstance,
    private readonly headers: Readonly<Record<string, string>> = {},
    /** What every address starts with. */
    private readonly base = '',
  ) {}

  get(url: string): Answer {
    return this.ask({ method: 'GET', url });
  }

  post(url: string, payload?: object): Answer {
    return this.write('POST', url, payload);
  }

  put(url: string, payload: object): Answer {
    return this.write('PUT', url, payload);
  }

  delete(url: string): Answer {
    return this.write('DELETE', url);
  }

  /** Asks who is here first, which is how a browser gets its token. */
  async signIn(email: string, password = 'demo'): Answer {
    await this.get('/api/session');
    return this.post('/api/session', { email, password });
  }

  async ask(options: InjectOptions): Answer {
    const response = await this.app.inject({
      ...options,
      url: `${this.base}${options.url}`,
      cookies: this.cookies,
      headers: { ...this.headers, ...options.headers },
    });
    for (const { name, value } of response.cookies) {
      if (value) this.cookies[name] = value;
      else delete this.cookies[name];
    }
    return response;
  }

  private write(
    method: 'POST' | 'PUT' | 'DELETE',
    url: string,
    payload?: object,
  ): Answer {
    const token = this.cookies['XSRF-TOKEN'];
    const headers = token ? { 'x-xsrf-token': token } : {};
    return this.ask({ method, url, payload, headers });
  }
}
