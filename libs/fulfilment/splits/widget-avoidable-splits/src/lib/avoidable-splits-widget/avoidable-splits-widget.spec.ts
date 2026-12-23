import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  SplitsSeed,
  provideSplitsFakes,
} from '@marketplace/fulfilment/splits/testing';
import { AvoidableSplitsWidget } from '../avoidable-splits-widget/avoidable-splits-widget';

describe(AvoidableSplitsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAvoidableSplits({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(orderMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAvoidableSplits({ label: 'In a tab' });

    await screen.findAllByText(orderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Splits to avoid' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAvoidableSplits({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing has to be split');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAvoidableSplits({ seed: { orders: [] } });

    const words = await screen.findByText('Nothing has to be split');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAvoidableSplits({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAvoidableSplits();

    expect(
      (await screen.findAllByText(orderMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountAvoidableSplits({
    seed = {
      orders: orderMother.list(4, {
        status: 'paid',
        placedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SplitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSplitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AvoidableSplitsWidget);
    return repository;
  }
});
