import type { Order } from '@marketplace/entities/order/model';
import {
  ContractSide,
  MyContract,
  withAddition,
  withSignature,
} from '@marketplace/purchase/contracts/util';
import { HttpError, anyObject } from '@marketplace/server/http';
import { AreaPlugin } from '@marketplace/server/plugins';
import { requireSignedIn } from '@marketplace/server/session';
import { FastifyRequest } from 'fastify';
import { ContractDrawer } from './contract-drawer';
import { writeContract } from './write-contract';

const params = {
  type: 'object',
  required: ['orderId'],
  properties: { orderId: { type: 'string', maxLength: 200 } },
} as const;
interface OrderParams {
  readonly orderId: string;
}
const words = (most: number) =>
  ({ type: 'string', pattern: '\\S', maxLength: most }) as const;

/** Contracts between those who buy and sell. Nobody else knows they are there. */
export const contractRoutes: AreaPlugin = async (app, { marketOf }) => {
  const drawer = new ContractDrawer();
  const response = { 200: anyObject };

  app.get<{ Params: OrderParams }>(
    '/contracts/:orderId',
    { schema: { params, response } },
    async (request) => (await findContract(request)).contract,
  );

  app.post<{
    Params: OrderParams;
    Body: { name: string; place: string; picture?: string };
  }>(
    '/contracts/:orderId/signatures',
    {
      schema: {
        params,
        body: {
          type: 'object',
          required: ['name', 'place'],
          properties: {
            name: words(200),
            place: words(200),
            // A drawing, never the address of something elsewhere.
            picture: {
              type: 'string',
              pattern: '^data:image/svg\\+xml,',
              maxLength: 100_000,
            },
          },
          additionalProperties: false,
        },
        response,
      },
    },
    async (request) => {
      const { market, contract } = await findContract(request);
      const signed = withSignature(contract, {
        ...request.body,
        side: contract.side,
        signedAt: new Date().toISOString(),
      });
      if (!signed) throw new HttpError(409, 'This order was called off');
      drawer.keep(market, contract.id, signed);
      return signed;
    },
  );

  app.post<{ Params: OrderParams; Body: { text: string } }>(
    '/contracts/:orderId/additions',
    {
      schema: {
        params,
        body: {
          type: 'object',
          required: ['text'],
          properties: { text: words(2000) },
          additionalProperties: false,
        },
        response,
      },
    },
    async (request) => {
      const { market, contract } = await findContract(request);
      const changed = withAddition(contract, {
        side: contract.side,
        text: request.body.text.trim(),
      });
      if (!changed) {
        throw new HttpError(
          409,
          'Nothing can be added to this contract any more',
        );
      }
      drawer.keep(market, contract.id, changed);
      return changed;
    },
  );

  async function findContract(
    request: FastifyRequest<{ Params: OrderParams }>,
  ) {
    const { user, sellerId } = requireSignedIn(request.visitor);
    const market = marketOf(request);
    const order = (await market.data.findOne(
      'order',
      request.params.orderId,
    )) as unknown as Order;
    const side = sideOf(order, user.id, sellerId);
    if (!side) throw new HttpError(404, "This doesn't exist");
    const contract: MyContract = await writeContract(
      market,
      order,
      drawer.find(market, order),
      side,
    );
    return { market, contract };
  }
};

function sideOf(
  { buyerId, sellerId }: Order,
  userId: string,
  shopId: string | undefined,
): ContractSide | undefined {
  if (buyerId === userId) return 'buyer';
  return shopId && sellerId === shopId ? 'seller' : undefined;
}
