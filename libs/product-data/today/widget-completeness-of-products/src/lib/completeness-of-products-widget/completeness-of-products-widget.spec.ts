import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/product-data/today/testing';
import { CompletenessOfProductsWidget } from '../completeness-of-products-widget/completeness-of-products-widget';

const item = itemMother.build({
  id: 'demo:1',
  name: 'Harbour lamp',
  completeness: 90,
});

describe(CompletenessOfProductsWidget, () => {
  it('weighs all parts the same', async () => {
    mountCompletenessOfProducts();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('90');
  });

  it('disappears when there is nothing to show', async () => {
    mountCompletenessOfProducts({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no items yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCompletenessOfProducts({ seed: { items: [] } });

    const words = await screen.findByText('There are no items yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCompletenessOfProducts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCompletenessOfProducts();

    expect(
      (await screen.findAllByText('Almost everything is there')).length,
    ).toBeGreaterThan(0);
  });

  function mountCompletenessOfProducts({
    seed = { items: [item] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CompletenessOfProductsWidget);
    return repository;
  }
});
