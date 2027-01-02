import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import type { Quote } from '@marketplace/entities/quote/model';
import {
  Conflict,
  Invalid,
  NotFound,
  answerOf,
  day,
  numberBetween,
  oneOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import {
  InsuranceChoice,
  RISKS,
  payoutFor,
} from '@marketplace/services/insurance/util';
import { progressOf } from '@marketplace/services/paperwork/util';
import { id, today } from './common';
import { ServiceFile, ServiceFiles } from './service-files';

const params = { ...inMarket, quoteId: id };
const file = answerOf<ServiceFile>();
const written = file.pipe(HttpApiSchema.status(201));

const FilesApi = HttpApi.make('files').add(
  HttpApiGroup.make('files')
    .add(
      HttpApiEndpoint.get('read', '/:quoteId', {
        params,
        success: file,
        error: refusals,
      }).annotate(
        Does,
        'What stands behind an offer for a loan, an insurance or the like, by the id of the quote',
      ),
      HttpApiEndpoint.post('reportDamage', '/:quoteId/damages', {
        params,
        payload: Schema.Struct({
          risk: oneOf(RISKS),
          happenedOn: day,
          cost: numberBetween(1, 10_000_000),
          text: textUpTo(2000),
        }),
        success: written,
        error: refusals,
      }).annotate(Does, 'Reports a damage to an insurance'),
      HttpApiEndpoint.post('handIn', '/:quoteId/papers', {
        params,
        payload: Schema.Struct({ paper: id, file: id }),
        success: written,
        error: refusals,
      }).annotate(Does, 'Hands in a paper somebody asked for'),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix(`${areaPath('services')}/files`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  FilesApi,
  'files',
  Effect.fnUntraced(function* (all) {
    const files = yield* ServiceFiles;
    return all
      .handle(
        'read',
        Effect.fnUntraced(function* ({ params }) {
          const { market, quote } = yield* ownQuote(params.quoteId);
          return yield* files.find(market, quote);
        }),
      )
      .handle(
        'reportDamage',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { market, quote } = yield* ownQuote(
            params.quoteId,
            'insurance',
          );
          if (quote.status !== 'accepted') {
            return yield* new Conflict({
              message: 'This insurance isn’t running',
            });
          }
          const { risk, happenedOn, cost } = payload;
          if (happenedOn > (yield* today)) {
            return yield* new Invalid({
              message: 'That day hasn’t come yet',
            });
          }
          return yield* files.change(market, quote, ({ choice, damages }) => {
            const insured = choice as unknown as InsuranceChoice;
            const { pays } = payoutFor(insured, risk, cost);
            const damage = { id: String(damages.length + 1), ...payload, pays };
            return { damages: [damage, ...damages] };
          });
        }),
      )
      .handle(
        'handIn',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { market, quote } = yield* ownQuote(
            params.quoteId,
            'paperwork',
          );
          const { choice, handedIn } = yield* files.find(market, quote);
          const { job } = progressOf({ job: String(choice['job']), handedIn });
          if (!job.needs.includes(payload.paper)) {
            return yield* new Invalid({ message: 'We don’t need this one' });
          }
          const added = { ...payload, day: yield* today };
          return yield* files.change(market, quote, ({ handedIn }) => ({
            handedIn: [
              ...handedIn.filter(({ paper }) => paper !== added.paper),
              added,
            ],
          }));
        }),
      );
  }),
);

/** What stands behind an offer, for whoever got it. */
export const fileRoutes = routesOf(FilesApi).pipe(Layer.provide(handlers));

/** Somebody else's looks the same as one that doesn't exist. */
const ownQuote = Effect.fnUntraced(function* (
  quoteId: string,
  kind?: Quote['kind'],
) {
  const { user } = yield* signedIn;
  const market = yield* CurrentAreaMarket;
  const found = yield* market.data.findOne('quote', quoteId);
  const quote = found as unknown as Quote;
  if (quote.customerId !== user.id || (kind && quote.kind !== kind)) {
    return yield* new NotFound();
  }
  return { market, quote };
});
