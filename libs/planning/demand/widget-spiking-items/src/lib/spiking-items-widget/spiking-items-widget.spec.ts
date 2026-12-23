import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  DemandSeed,
  provideDemandFakes,
} from '@marketplace/planning/demand/testing';
import { SpikingItemsWidget } from '../spiking-items-widget/spiking-items-widget';

describe(SpikingItemsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSpikingItems({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(itemMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSpikingItems({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Items to watch' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSpikingItems({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No item stands out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSpikingItems({ seed: { items: [] } });

    const words = await screen.findByText('No item stands out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSpikingItems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSpikingItems();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSpikingItems({
    seed = {
      items: itemMother.list(4, {
        status: 'approved',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DemandSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDemandFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SpikingItemsWidget);
    return repository;
  }
});
