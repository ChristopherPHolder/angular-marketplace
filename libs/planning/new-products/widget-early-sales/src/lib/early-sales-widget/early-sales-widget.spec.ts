import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  NewProductsSeed,
  provideNewProductsFakes,
} from '@marketplace/planning/new-products/testing';
import { EarlySalesWidget } from '../early-sales-widget/early-sales-widget';

const item = itemMother.build({ id: 'demo:1', status: 'approved' });

describe(EarlySalesWidget, () => {
  it('leads to all about it', async () => {
    mountEarlySales();

    const link = await screen.findByRole('link', {
      name: 'Open newest arrival',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/planning/new-products');
  });

  it('disappears when there is nothing to show', async () => {
    mountEarlySales({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing has arrived');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEarlySales({ seed: { items: [] } });

    const words = await screen.findByText('Nothing has arrived');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEarlySales({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountEarlySales();

    expect(
      (await screen.findAllByText(itemTitle(item))).length,
    ).toBeGreaterThan(0);
  });

  function mountEarlySales({
    seed = { items: [item] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NewProductsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNewProductsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(EarlySalesWidget);
    return repository;
  }
});
