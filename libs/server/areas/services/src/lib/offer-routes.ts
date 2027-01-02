import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { item, refusals, Does, routesOf } from '@marketplace/server/http';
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
import { addDays } from '@marketplace/toolkit/dates';
import { id, publicListing, today } from './common';
import { Choice, OFFER_MAKERS, OfferMaker } from './offer-makers';
import { ServiceFiles } from './service-files';

/** How long a price holds. */
const DAYS_TO_THINK = 14;

const offer = <
  const Kind extends string,
  Chosen extends Schema.Codec<Choice, unknown>,
>(
  kind: Kind,
  { choice }: { readonly choice: Chosen },
) =>
  HttpApiEndpoint.post(kind, `/${kind}`, {
    params: inMarket,
    payload: Schema.Struct({ choice, listingId: Schema.optionalKey(id) }),
    success: item.pipe(HttpApiSchema.status(201)),
    error: refusals,
  }).annotate(
    Does,
    `Gets the person an offer for ${kind} from a partner of the market. It binds nobody: \`files.read\` has what follows`,
  );

const OffersApi = HttpApi.make('offers').add(
  HttpApiGroup.make('offers')
    .add(
      offer('loan', OFFER_MAKERS.loan),
      offer('insurance', OFFER_MAKERS.insurance),
      offer('transport', OFFER_MAKERS.transport),
      offer('valuation', OFFER_MAKERS.valuation),
      offer('paperwork', OFFER_MAKERS.paperwork),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix(`${areaPath('services')}/offers`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  OffersApi,
  'offers',
  Effect.fnUntraced(function* (all) {
    const files = yield* ServiceFiles;

    const askFor = <Chosen extends Choice>(
      kind: string,
      { make }: Pick<OfferMaker<Chosen>, 'make'>,
    ) =>
      Effect.fnUntraced(function* ({
        payload: { choice, listingId },
      }: {
        readonly payload: {
          readonly choice: Chosen;
          readonly listingId?: string;
        };
      }) {
        const visitor = yield* signedIn;
        const market = yield* CurrentAreaMarket;
        const listing = yield* publicListing(market, listingId);
        const { currency } = yield* market.configuration;
        const made = yield* make(choice, {
          listing,
          money: (amount) => ({ amount, currency }),
        });
        const quote = yield* market.data.create(
          'quote',
          {
            ...made,
            kind,
            customerId: visitor.user.id,
            ...(listing && { listingId: listing.id }),
            validUntil: addDays(yield* today, DAYS_TO_THINK),
          },
          visitor,
        );
        yield* files.open(market, quote.id, choice);
        return quote;
      });

    return all
      .handle('loan', askFor('loan', OFFER_MAKERS.loan))
      .handle('insurance', askFor('insurance', OFFER_MAKERS.insurance))
      .handle('transport', askFor('transport', OFFER_MAKERS.transport))
      .handle('valuation', askFor('valuation', OFFER_MAKERS.valuation))
      .handle('paperwork', askFor('paperwork', OFFER_MAKERS.paperwork));
  }),
);

export const offerRoutes = routesOf(OffersApi).pipe(Layer.provide(handlers));
