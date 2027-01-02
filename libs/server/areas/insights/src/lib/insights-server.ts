import { Effect, Layer, Schema } from 'effect';
import { HttpServerResponse } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { Order } from '@marketplace/entities/order/model';
import {
  day,
  noAccess,
  refusals,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaPlugin,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  onlyWith,
} from '@marketplace/server/session';
import { ordersCsv } from './orders-csv';

const CSV = 'text/csv; charset=utf-8';

const InsightsApi = HttpApi.make('insights').add(
  HttpApiGroup.make('insights')
    .add(
      // The page hides the button, but that doesn't keep anybody from asking.
      HttpApiEndpoint.get('ordersCsv', '/orders.csv', {
        params: inMarket,
        query: {
          from: Schema.optionalKey(day),
          to: Schema.optionalKey(day),
        },
        success: Schema.String.pipe(HttpApiSchema.asText({ contentType: CSV })),
        error: refusals,
      })
        .annotate(Does, 'The orders of the shop as CSV, between two days')
        .annotate(Access, onlyWith('insights.exports.view')),
    )
    .prefix(areaPath('insights'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(InsightsApi, 'insights', (all) =>
  all.handle(
    'ordersCsv',
    Effect.fnUntraced(function* ({ query: { from = '', to = '9999' } }) {
      const { sellerId } = yield* CurrentVisitor;
      // Staff may look at numbers, but have no orders of their own.
      if (!sellerId) return yield* noAccess();
      const { data } = yield* CurrentAreaMarket;
      const orders = (yield* data.all('order', {
        filters: { sellerId },
      })) as unknown as readonly Order[];
      const inPeriod = orders.filter(({ placedAt }) => {
        const placedOn = placedAt.slice(0, 10);
        return placedOn >= from && placedOn <= to;
      });
      return HttpServerResponse.text(ordersCsv(inPeriod), {
        contentType: CSV,
        headers: {
          'Content-Disposition': 'attachment; filename="orders.csv"',
        },
      });
    }),
  ),
);

/** What a seller takes away from their numbers. */
export const insightsServer: AreaPlugin = {
  area: 'insights',
  layer: routesOf(InsightsApi).pipe(Layer.provide(handlers)),
};
