import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import {
  SettlementSeed,
  provideSettlementFakes,
} from '@marketplace/saleroom/settlement/testing';
import { SaleTotalWidget } from '../sale-total-widget/sale-total-widget';

describe(SaleTotalWidget, () => {
  it('names the groups and what they come to', async () => {
    mountSaleTotal();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountSaleTotal({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountSaleTotal({ seed: { lots: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing has been sold yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSaleTotal({ seed: { lots: [] } });

    const words = await screen.findByText('Nothing has been sold yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSaleTotal({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSaleTotal({
    seed = { lots: lotMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SettlementSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSettlementFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LotRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SaleTotalWidget);
    return repository;
  }
});
