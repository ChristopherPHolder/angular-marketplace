import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { MapSource } from '@marketplace/core/maps/contract';
import { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import { Coordinates } from '@marketplace/toolkit/geometry';
import {
  NotFound,
  answerOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import { Markets, marketOfVisitor } from '@marketplace/server/open-market';
import { FromVisitor } from '@marketplace/server/session';

const numbers = (count: number) => {
  const number = '-?\\d{1,3}(\\.\\d+)?';
  return Schema.String.check(
    Schema.isPattern(new RegExp(`^(${number},){${count - 1}}${number}$`)),
  );
};
/** Such as `40.12,-30.5`, always latitude first. */
const point = numbers(2);

const Place = answerOf<FoundPlace>();

const MapsApi = HttpApi.make('maps').add(
  HttpApiGroup.make('maps')
    .add(
      HttpApiEndpoint.get('places', '/places', {
        query: { text: textUpTo(100), near: Schema.optionalKey(point) },
        success: Schema.Array(Place),
        error: refusals,
      }).annotate(Does, 'Finds places on the map by what somebody typed'),
      HttpApiEndpoint.get('name', '/name', {
        query: { at: point },
        success: Schema.NullOr(Place),
        error: refusals,
      }).annotate(Does, 'What a point on the map is called'),
      HttpApiEndpoint.get('shapes', '/shapes', {
        query: { bounds: numbers(4) },
        success: Schema.Array(answerOf<MapShape>()),
        error: refusals,
      }).annotate(Does, 'What a map draws within these bounds'),
    )
    .prefix('/api/maps')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  MapsApi,
  'maps',
  Effect.fnUntraced(function* (all) {
    const mapHere = Effect.provideService(openMap, Markets, yield* Markets);
    return all
      .handle(
        'places',
        Effect.fnUntraced(function* ({ query }) {
          const { source, ...here } = yield* mapHere;
          const near = query.near ? readPoint(query.near) : undefined;
          const text = query.text.trim();
          if (text.length < 3) return [];
          return yield* source.findPlaces({ ...here, text, near });
        }),
      )
      .handle(
        'name',
        Effect.fnUntraced(function* ({ query }) {
          const { source, ...here } = yield* mapHere;
          const coordinates = readPoint(query.at);
          return (yield* source.nameOf({ ...here, coordinates })) ?? null;
        }),
      )
      .handle(
        'shapes',
        Effect.fnUntraced(function* ({ query }) {
          const { source, market } = yield* mapHere;
          const [south, west, north, east] = query.bounds
            .split(',')
            .map(Number);
          const bounds = { south, west, north, east };
          return yield* source.shapesIn({ market, bounds });
        }),
      );
  }),
);

/** `GET /maps/places?text=&near=`, `/maps/name?at=` and `/maps/shapes?bounds=`. */
export const mapRoutes = routesOf(MapsApi).pipe(Layer.provide(handlers));

/** Of the market somebody says they are in. */
const openMap = Effect.gen(function* () {
  const market = yield* marketOfVisitor;
  const source = market?.data.service<MapSource>('maps');
  if (!market || !source) {
    return yield* new NotFound({ message: 'There is no map here' });
  }
  const { language } = yield* market.configuration;
  return { source, market: market.name, language };
});

function readPoint(text: string): Coordinates {
  const [latitude, longitude] = text.split(',').map(Number);
  return { latitude, longitude };
}
