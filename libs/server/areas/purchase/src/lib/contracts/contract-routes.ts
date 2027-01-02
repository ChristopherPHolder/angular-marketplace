import { DateTime, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import type { Order } from '@marketplace/entities/order/model';
import {
  ContractSide,
  MyContract,
  withAddition,
  withSignature,
} from '@marketplace/purchase/contracts/util';
import {
  Conflict,
  NotFound,
  answerOf,
  refusals,
  textUpTo,
  Does,
  NotForAgents,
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
import { makeContractDrawer } from './contract-drawer';
import { writeContract } from './write-contract';

const params = { ...inMarket, orderId: textUpTo(200) };
const answers = {
  params,
  success: answerOf<MyContract>(),
  error: refusals,
};
const words = (most: number) => textUpTo(most).check(Schema.isPattern(/\S/));

const ContractsApi = HttpApi.make('contracts').add(
  HttpApiGroup.make('contracts')
    .add(
      HttpApiEndpoint.get('read', '/:orderId', answers).annotate(
        Does,
        'The contract of an order, with who signed it',
      ),
      HttpApiEndpoint.post('sign', '/:orderId/signatures', {
        ...answers,
        payload: Schema.Struct({
          name: words(200),
          place: words(200),
          // A drawing, never the address of something elsewhere.
          picture: Schema.optionalKey(
            textUpTo(100_000).check(Schema.isPattern(/^data:image\/svg\+xml,/)),
          ),
        }),
      }).annotate(NotForAgents, 'Nobody but the person signs for them'),
      HttpApiEndpoint.post('add', '/:orderId/additions', {
        ...answers,
        payload: Schema.Struct({ text: words(2000) }),
      }).annotate(
        Does,
        'Adds an agreement to a contract. Who signed before has to sign again',
      ),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix(`${areaPath('purchase')}/contracts`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  ContractsApi,
  'contracts',
  Effect.fnUntraced(function* (all) {
    const drawer = yield* makeContractDrawer;

    const findContract = Effect.fnUntraced(function* (orderId: string) {
      const { user, sellerId } = yield* signedIn;
      const market = yield* CurrentAreaMarket;
      const order = (yield* market.data.findOne(
        'order',
        orderId,
      )) as unknown as Order;
      const side = sideOf(order, user.id, sellerId);
      if (!side) return yield* new NotFound();
      const kept = yield* drawer.find(market, order);
      const contract = yield* writeContract(market, order, kept, side);
      return { market, order, contract };
    });

    return all
      .handle('read', ({ params }) =>
        Effect.map(findContract(params.orderId), ({ contract }) => contract),
      )
      .handle(
        'sign',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { market, order, contract } = yield* findContract(
            params.orderId,
          );
          const signedAt = DateTime.formatIso(yield* DateTime.now);
          const { side } = contract;
          const signed = yield* drawer.change(market, order, (kept) =>
            withSignature(
              { ...contract, ...kept },
              { ...payload, side, signedAt },
            ),
          );
          if (signed) return signed;
          return yield* new Conflict({ message: 'This order was called off' });
        }),
      )
      .handle(
        'add',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { market, order, contract } = yield* findContract(
            params.orderId,
          );
          const addition = { side: contract.side, text: payload.text.trim() };
          const changed = yield* drawer.change(market, order, (kept) =>
            withAddition({ ...contract, ...kept }, addition),
          );
          if (changed) return changed;
          return yield* new Conflict({
            message: 'Nothing can be added to this contract any more',
          });
        }),
      );
  }),
);

/** Contracts between those who buy and sell. Nobody else knows they are there. */
export const contractRoutes = routesOf(ContractsApi).pipe(
  Layer.provide(handlers),
);

function sideOf(
  { buyerId, sellerId }: Order,
  userId: string,
  shopId: string | undefined,
): ContractSide | undefined {
  if (buyerId === userId) return 'buyer';
  return shopId && sellerId === shopId ? 'seller' : undefined;
}
