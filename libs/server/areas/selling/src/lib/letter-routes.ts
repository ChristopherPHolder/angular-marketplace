import { DateTime, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  BodyLimit,
  KB,
  NotFound,
  clientAddress,
  makeRateLimiter,
  refusals,
  sourceId,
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
import { CurrentVisitor, FromVisitor } from '@marketplace/server/session';

/** Something to read, and not only spaces. */
const words = (most: number) => textUpTo(most).check(Schema.isPattern(/\S/));

const LetterApi = HttpApi.make('letters').add(
  HttpApiGroup.make('letters')
    .add(
      HttpApiEndpoint.post('write', '/:id/letters', {
        params: { ...inMarket, id: sourceId },
        payload: Schema.Struct({
          name: words(80),
          email: textUpTo(200).check(Schema.isPattern(/^[^\s@<>]+@[^\s@<>]+$/)),
          phone: Schema.optionalKey(
            textUpTo(30).check(Schema.isPattern(/^[0-9+() .-]*$/)),
          ),
          text: words(5000),
          listingId: Schema.optionalKey(sourceId),
        }),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Writes to a shop without an account')
        .annotate(BodyLimit, 32 * KB),
    )
    .prefix(`${areaPath('selling')}/shops`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  LetterApi,
  'letters',
  Effect.fnUntraced(function* (all) {
    const perSender = yield* makeRateLimiter({
      what: 'letters',
      most: 10,
      period: '1 hour',
    });
    return all.handle(
      'write',
      Effect.fnUntraced(function* ({ params, payload }) {
        const visitor = yield* CurrentVisitor;
        const authorId = visitor.user?.id ?? '';
        const sender = authorId || (yield* clientAddress);
        yield* perSender.check(sender);
        yield* perSender.count(sender);
        const { data } = yield* CurrentAreaMarket;
        const seller = yield* data.findOne('seller', params.id);
        if (seller['status'] !== 'active') {
          return yield* new NotFound({ message: 'This shop isn’t open' });
        }
        const { text, listingId, name, email, phone } = payload;
        const listing = listingId
          ? yield* data.findOne('listing', listingId)
          : undefined;
        yield* data.create(
          'conversation',
          {
            subject: 'Question about a listing',
            kind: 'private',
            // Of another shop it says nothing to this one.
            listingId:
              listing?.['sellerId'] === seller.id ? listing.id : undefined,
            startedById: authorId,
            withId: seller['userId'],
            guest: { name: name.trim(), email, ...(phone && { phone }) },
            messages: [
              {
                id: '1',
                authorId,
                text,
                sentAt: DateTime.formatIso(yield* DateTime.now),
              },
            ],
            unread: 1,
          },
          visitor,
        );
      }),
    );
  }),
);

/**
 * `/shops/:id/letters`: writing to a seller without an account. It arrives where
 * their other messages are, with how to reach whoever wrote it.
 */
export const letterRoutes = routesOf(LetterApi).pipe(Layer.provide(handlers));
