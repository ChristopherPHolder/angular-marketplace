import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Sending something back. */
@Service()
export class ReturnsStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'orders/returns';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'return.requested',
      text: 'The seller knows that you want to send back something from order {what}',
      value: 'orderName',
    },
  ] as const;
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
  readonly shipments = moreOf(ShipmentLoader, { side: 'buying' });
  readonly shipment = oneOf(ShipmentLoader);
}
