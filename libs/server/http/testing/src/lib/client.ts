type Method = 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE';

export interface Question {
  readonly method?: Method;
  readonly url: string;
  /** Goes out as JSON, unless it is text already. */
  readonly payload?: object | string | Buffer;
  readonly headers?: Readonly<Record<string, string>>;
}

export interface AnsweredCookie {
  readonly name: string;
  readonly value: string;
  /** Everything after the value: `Path=/; HttpOnly`. */
  readonly rules: string;
}

/** What came back, read to its end. */
export class Answer {
  readonly statusCode: number;
  /** By their names in small letters. */
  readonly headers: Readonly<Record<string, string>>;
  readonly cookies: readonly AnsweredCookie[];

  constructor(
    { status, headers }: Response,
    readonly rawPayload: Buffer,
  ) {
    this.statusCode = status;
    this.headers = Object.fromEntries(headers);
    this.cookies = headers.getSetCookie().map((cookie) => {
      const [, name = '', value = '', rules = ''] =
        /^([^=]+)=([^;]*);?\s*(.*)$/.exec(cookie) ?? [];
      return { name, value, rules };
    });
  }

  get body(): string {
    return this.rawPayload.toString();
  }

  // Tests look into answers without a type for each of them.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  json<T = any>(): T {
    return JSON.parse(this.body) as T;
  }
}

/** Where a client sends its questions. */
export interface Answering {
  readonly fetch: (request: Request) => Promise<Response>;
}

/** Asks once, without keeping anything. */
export async function ask(
  { fetch }: Answering,
  { method = 'GET', url, payload, headers }: Question,
): Promise<Answer> {
  const isJson =
    payload !== undefined &&
    typeof payload !== 'string' &&
    !Buffer.isBuffer(payload);
  const response = await fetch(
    new Request(new URL(url, 'http://localhost'), {
      method,
      headers: {
        ...(isJson && { 'content-type': 'application/json' }),
        ...headers,
      },
      body: (isJson ? JSON.stringify(payload) : payload) as RequestInit['body'],
    }),
  );
  return new Answer(response, Buffer.from(await response.arrayBuffer()));
}

/** A browser as far as our server can tell: it keeps cookies and sends the token back. */
export class Client {
  readonly cookies: Record<string, string> = {};

  constructor(
    private readonly server: Answering,
    private readonly headers: Readonly<Record<string, string>> = {},
    /** What every address starts with. */
    private readonly base = '',
  ) {}

  get(url: string): Promise<Answer> {
    return this.ask({ url });
  }

  post(url: string, payload?: object): Promise<Answer> {
    return this.write('POST', url, payload);
  }

  put(url: string, payload: object): Promise<Answer> {
    return this.write('PUT', url, payload);
  }

  delete(url: string): Promise<Answer> {
    return this.write('DELETE', url);
  }

  /** Asks who is here first, which is how a browser gets its token. */
  async signIn(email: string, password = 'demo'): Promise<Answer> {
    await this.get('/api/session');
    return this.post('/api/session', { email, password });
  }

  async ask({ url, headers, ...question }: Question): Promise<Answer> {
    const cookie = Object.entries(this.cookies)
      .map(([name, value]) => `${name}=${value}`)
      .join('; ');
    const answer = await ask(this.server, {
      ...question,
      url: `${this.base}${url}`,
      headers: { ...(cookie && { cookie }), ...this.headers, ...headers },
    });
    for (const { name, value } of answer.cookies) {
      if (value) this.cookies[name] = value;
      else delete this.cookies[name];
    }
    return answer;
  }

  private write(
    method: Method,
    url: string,
    payload?: object,
  ): Promise<Answer> {
    const token = this.cookies['XSRF-TOKEN'];
    const headers = token ? { 'x-xsrf-token': token } : undefined;
    return this.ask({ method, url, payload, headers });
  }
}
