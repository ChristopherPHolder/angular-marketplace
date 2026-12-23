import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  SupplySeed,
  provideSupplyFakes,
} from '@marketplace/planning/supply/testing';
import { LateInboundWidget } from '../late-inbound-widget/late-inbound-widget';

describe(LateInboundWidget, () => {
  it('counts down to the next one', async () => {
    mountLateInbound();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountLateInbound({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('Nothing is on its way')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountLateInbound({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on its way');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLateInbound({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('Nothing is on its way');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLateInbound({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLateInbound({
    seed = {
      purchaseOrders: [
        purchaseOrderMother.build({
          id: 'demo:1',
          status: 'ordered',
          expectedAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplyFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LateInboundWidget);
    return repository;
  }
});
