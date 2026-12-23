import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  ReorderingSeed,
  provideReorderingFakes,
} from '@marketplace/purchasing/reordering/testing';
import { ReorderSuggestionsWidget } from '../reorder-suggestions-widget/reorder-suggestions-widget';

describe(ReorderSuggestionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountReorderSuggestions({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(stockItemMother.list(4).map((one) => one.itemName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountReorderSuggestions({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(
      screen.queryByRole('heading', { name: 'Worth reordering' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountReorderSuggestions({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is in stock yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReorderSuggestions({ seed: { stockItems: [] } });

    const words = await screen.findByText('Nothing is in stock yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReorderSuggestions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReorderSuggestions();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountReorderSuggestions({
    seed = { stockItems: stockItemMother.list(4, { quantity: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReorderingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReorderingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReorderSuggestionsWidget);
    return repository;
  }
});
