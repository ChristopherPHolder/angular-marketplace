// @vitest-environment node
import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  BodyLimit,
  Conflict,
  SourceUnavailable,
  refusals,
} from '@marketplace/server/http';
import { KeptData } from '@marketplace/server/storage';
import { ask, serve } from '@marketplace/server/http/testing';
import { Access, onlyWith, whenSignedIn } from './access';
import { FromVisitor } from './from-visitor';
import { Sessions } from './sessions';
import { CurrentVisitor } from './visitor';

const XSRF = { 'x-xsrf-token': 'token' };
const answers = { success: Schema.Struct({}), error: refusals };

const Api = HttpApi.make('test').add(
  HttpApiGroup.make('test')
    .add(
      HttpApiEndpoint.get('me', '/me', {
        success: Schema.Struct({ name: Schema.String }),
        error: refusals,
      }).annotate(Access, whenSignedIn),
      HttpApiEndpoint.get('orders', '/orders', answers).annotate(
        Access,
        onlyWith('selling.orders.view'),
      ),
      HttpApiEndpoint.get('payouts', '/payouts', answers).annotate(
        Access,
        onlyWith('selling.payouts.view'),
      ),
      HttpApiEndpoint.post('order', '/orders', {
        payload: Schema.Struct({ size: Schema.Int }),
        ...answers,
      }).annotate(BodyLimit, 100),
      HttpApiEndpoint.get('sold', '/sold', answers),
      HttpApiEndpoint.get('down', '/down', answers),
      HttpApiEndpoint.get('broken', '/broken', answers),
    )
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(Api, 'test', (all) =>
  all
    .handle('me', () =>
      Effect.map(CurrentVisitor, ({ user }) => ({
        name: user?.name ?? '',
        secret: 'refresh-token',
      })),
    )
    .handle('orders', () => Effect.succeed({}))
    .handle('payouts', () => Effect.succeed({}))
    .handle('order', () => Effect.succeed({}))
    .handle('sold', () => new Conflict({ message: 'Sold' }))
    .handle(
      'down',
      () => new SourceUnavailable({ message: 'Key 123 is invalid' }),
    )
    .handle('broken', () => Effect.die(new Error('Boom'))),
);

describe(FromVisitor, () => {
  it('knows who is asking from their session, and only for as long as it lasts', async () => {
    const { get } = await createServer();
    const answer = await get('/me');
    // What an endpoint didn't promise stays here.
    expect(answer.json()).toEqual({ name: 'Ada' });
    expect(answer.headers['cache-control']).toBe('no-store');

    const short = await createServer(0);
    expect((await short.get('/me')).statusCode).toBe(401);
  });

  it('refuses a session nobody opened', async () => {
    const { server } = await createServer();

    const headers = { cookie: 'session=x' };
    const { statusCode } = await ask(server, { url: '/me', headers });

    expect(statusCode).toBe(401);
  });

  it('refuses to write without the token only our pages can read', async () => {
    const { post } = await createServer();

    expect((await post({ size: 1 }, {})).statusCode).toBe(403);
    expect((await post({ size: 1 })).statusCode).toBe(200);
  });

  it('refuses a permission somebody does not have', async () => {
    const { get, server } = await createServer();

    expect((await get('/orders')).statusCode).toBe(200);
    expect((await get('/payouts')).statusCode).toBe(403);
    expect((await ask(server, { url: '/payouts' })).statusCode).toBe(401);
  });

  it('says what is wrong with what somebody sent', async () => {
    const { post } = await createServer();
    const said = async (payload: object | string, headers = {}) => {
      const answer = await post(payload, { ...XSRF, ...headers });
      return [answer.statusCode, answer.json().message];
    };

    expect(await said({ size: 'big' })).toEqual([400, "We can't read that"]);
    expect(await said('{', { 'content-type': 'application/json' })).toEqual([
      400,
      "We can't read that",
    ]);
    expect(await said({ size: 1, text: 'x'.repeat(200) })).toEqual([
      413,
      'That is too much at once',
    ]);
    expect(await said('size=1', { 'content-type': 'text/plain' })).toEqual([
      415,
      "We can't read this kind of file",
    ]);
  });

  it('passes on what people may know, and nothing that is our fault', async () => {
    const { get } = await createServer();
    const said = async (url: string) => {
      const answer = await get(url);
      return [answer.statusCode, answer.json()];
    };
    const ourFault = { message: 'Something went wrong on our side' };

    expect(await said('/sold')).toEqual([409, { message: 'Sold' }]);
    expect(await said('/down')).toEqual([500, ourFault]);
    expect(await said('/broken')).toEqual([500, ourFault]);
  });

  async function createServer(length?: number) {
    const server = await serve(
      HttpApiBuilder.layer(Api).pipe(Layer.provide(handlers)),
      FromVisitor.layer.pipe(
        Layer.provideMerge(Sessions.layer({ length })),
        Layer.provideMerge(KeptData.layerMemory),
      ),
    );
    const ada = {
      id: 'demo:ada',
      name: 'Ada',
      permissions: ['selling.orders.view'],
    };
    const { token } = await server.run(
      Sessions.use(({ open }) => open(ada, 'sneakers')),
    );
    const cookie = `session=${token}; XSRF-TOKEN=token`;
    return {
      server,
      get: (url: string) => ask(server, { url, headers: { cookie } }),
      post: (
        payload: object | string,
        headers: Readonly<Record<string, string>> = XSRF,
      ) =>
        ask(server, {
          method: 'POST',
          url: '/orders',
          payload,
          headers: { cookie, ...headers },
        }),
    };
  }
});
