import { Order } from '@marketplace/entities/order/model';
import { HttpError } from '@marketplace/server/http';
import { AreaPlugin } from '@marketplace/server/plugins';
import { requirePermission } from '@marketplace/server/session';
import { ordersCsv } from './orders-csv';

interface Period {
  readonly from?: string;
  readonly to?: string;
}
const day = { type: 'string', format: 'date' } as const;

/** What a seller takes away from their numbers. */
export const insightsServer: AreaPlugin = async (app, { marketOf }) => {
  app.get<{ Querystring: Period }>(
    '/orders.csv',
    {
      // Before anything else happens. The page hides the button, but that
      // doesn't keep anybody from asking.
      onRequest: async ({ visitor }) =>
        requirePermission(visitor, 'insights.exports.view'),
      schema: {
        querystring: { type: 'object', properties: { from: day, to: day } },
      },
    },
    async (request, reply) => {
      const { sellerId } = request.visitor;
      // Staff may look at numbers, but have no orders of their own.
      if (!sellerId) throw new HttpError(403, "You don't have access to this");
      const { from = '', to = '9999' } = request.query;
      const orders = (await marketOf(request).data.all('order', {
        filters: { sellerId },
      })) as unknown as readonly Order[];
      const inPeriod = orders.filter(({ placedAt }) => {
        const placedOn = placedAt.slice(0, 10);
        return placedOn >= from && placedOn <= to;
      });
      reply.type('text/csv; charset=utf-8');
      reply.header('Content-Disposition', 'attachment; filename="orders.csv"');
      return ordersCsv(inPeriod);
    },
  );
};
