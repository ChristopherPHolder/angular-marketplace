import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import type { NewShop } from '@marketplace/core/session/util';
import {
  Conflict,
  Forbidden,
  NotPossible,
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
  CurrentVisitor,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';

const newShop: Schema.Codec<NewShop> = Schema.Struct({
  name: textUpTo(60).check(Schema.isPattern(/\S/)),
  kind: oneOf(['private', 'professional']),
  city: Schema.optionalKey(textUpTo(60)),
  contactPhone: Schema.optionalKey(textUpTo(30)),
  contactByChat: Schema.optionalKey(Schema.Boolean),
});

const ShopApi = HttpApi.make('shops').add(
  HttpApiGroup.make('shops')
    .add(
      HttpApiEndpoint.post('open', '/shops', {
        params: inMarket,
        payload: newShop,
        success: Schema.Struct({ id: Schema.String }).pipe(
          HttpApiSchema.status(201),
        ),
        error: refusals,
      })
        .annotate(
          Does,
          'Opens a shop for the person, where a market lets everybody sell at once',
        )
        .annotate(Access, whenSignedIn),
    )
    .prefix(areaPath('selling'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(ShopApi, 'shops', (all) =>
  all.handle(
    'open',
    Effect.fnUntraced(function* ({ payload }) {
      const { configuration, data, people } = yield* CurrentAreaMarket;
      const { selling } = yield* configuration;
      if (selling?.shops?.review !== false) {
        return yield* new Forbidden({
          message: 'Somebody looks at every new shop here',
        });
      }
      const { companies } = people;
      if (!companies?.open) {
        return yield* new NotPossible({
          message: 'Somebody else keeps the companies here',
        });
      }
      const { user } = yield* signedIn;
      const [own] = yield* data.all('seller', { filters: { userId: user.id } });
      if (own) {
        return yield* new Conflict({ message: 'You have a shop already' });
      }
      const name = payload.name.trim();
      const { id } = yield* data.create(
        'seller',
        {
          city: '',
          ...payload,
          name,
          userId: user.id,
          specialties: [],
          status: 'active',
        },
        yield* CurrentVisitor,
      );
      yield* companies.open({ id, name, ownerId: user.id });
      return { id };
    }),
  ),
);

/**
 * `/shops`: a shop that is open at once, where the market looks at nobody
 * first. Everywhere else somebody asks for one and waits.
 */
export const shopRoutes = routesOf(ShopApi).pipe(Layer.provide(handlers));
