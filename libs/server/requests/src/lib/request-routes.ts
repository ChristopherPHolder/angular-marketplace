import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  BodyLimit,
  Invalid,
  KB,
  anyFields,
  clientAddress,
  makeRateLimiter,
  maybe,
  openFields,
  pageOf,
  refusals,
  sourceId,
  textUpTo,
  wholeInAddress,
  Does,
  routesOf,
} from '@marketplace/server/http';
import { Domain, domains } from '@marketplace/server/domains';
import {
  CurrentMarket,
  InMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  allowedTo,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { RequestStore } from './request-store';

const PAGE_SIZE = 24;
const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);
/** Whoever asks for this is about to look into somebody's account. */
const LOOK = 'operations/support-access/request-access-to-an-account';

/** `<area>/<domain>/<form>` */
const kind = textUpTo(200).check(
  Schema.isPattern(/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/),
);

const Sent = Schema.Struct({
  id: Schema.String,
  kind: Schema.String,
  about: maybe(Schema.String),
  answers: anyFields,
  status: Schema.String,
  sentAt: Schema.String,
});

const RequestsApi = HttpApi.make('requests').add(
  HttpApiGroup.make('requests')
    .add(
      HttpApiEndpoint.get('own', '/', {
        params: inMarket,
        query: {
          kind: Schema.optionalKey(kind),
          page: Schema.optionalKey(wholeInAddress(1, 100_000)),
          pageSize: Schema.optionalKey(wholeInAddress(1, 100)),
        },
        success: pageOf(Sent),
        error: refusals,
      })
        .annotate(
          Does,
          'What the person asked for with a form, such as a test drive, and what became of it',
        )
        .annotate(Access, whenSignedIn),
      // Asking doesn't take an account. Only reading it back does.
      HttpApiEndpoint.post('send', '/', {
        params: inMarket,
        payload: Schema.Struct({
          kind,
          about: Schema.optionalKey(sourceId),
          answers: openFields,
        }),
        success: Sent.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(
          Does,
          'Sends a form, such as for a quote or a test drive. Its kind is `<area>/<domain>/<form>`',
        )
        .annotate(BodyLimit, 32 * KB),
    )
    .prefix('/api/markets/:market/requests')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  RequestsApi,
  'requests',
  Effect.fnUntraced(function* (all) {
    const store = yield* RequestStore;
    const perSender = yield* makeRateLimiter({
      what: 'requests',
      most: 30,
      period: '10 minutes',
    });
    return all
      .handle(
        'own',
        Effect.fnUntraced(function* ({ query }) {
          const { user } = yield* signedIn;
          const { name } = yield* CurrentMarket;
          const { page = 1, pageSize = PAGE_SIZE } = query;
          const found = yield* store.of(name, user.id, query.kind);
          const start = (page - 1) * pageSize;
          const items = found.slice(start, start + pageSize);
          return { items, total: found.length, page, pageSize };
        }),
      )
      .handle(
        'send',
        Effect.fnUntraced(function* ({ payload }) {
          const visitor = yield* CurrentVisitor;
          const market = yield* CurrentMarket;
          const sender = visitor.user?.id ?? (yield* clientAddress);
          yield* perSender.check(sender);
          const module = payload.kind.split('/').slice(0, 2).join('/');
          const domain = DOMAINS.get(module);
          if (!domain) {
            return yield* new Invalid({ message: 'Nobody answers this here' });
          }
          if (domain.access === 'permission') yield* allowedTo(domain.manage);
          yield* perSender.count(sender);
          if (payload.kind === LOOK) {
            const { theirEMail, whyNeedLook } = payload.answers;
            yield* market.audit.addLook(
              visitor,
              String(theirEMail),
              String(whyNeedLook),
            );
          }
          return yield* store.add(market.name, visitor.user?.id, payload);
        }),
      );
  }),
);

/** `/requests`: asking for a test drive or a quote, and what became of it. */
export const requestRoutes = routesOf(RequestsApi).pipe(
  Layer.provide(handlers),
);
