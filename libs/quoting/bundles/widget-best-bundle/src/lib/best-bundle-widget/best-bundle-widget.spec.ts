import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import {
  BundlesSeed,
  provideBundlesFakes,
} from '@marketplace/quoting/bundles/testing';
import { BestBundleWidget } from '../best-bundle-widget/best-bundle-widget';

describe(BestBundleWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBestBundle({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(priceListMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountBestBundle({ label: 'In a tab' });

    await screen.findAllByText(priceListMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Best bundle offers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBestBundle({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No bundle is offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestBundle({ seed: { priceLists: [] } });

    const words = await screen.findByText('No bundle is offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestBundle({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestBundle();

    expect(
      (await screen.findAllByText(priceListMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountBestBundle({
    seed = {
      priceLists: priceListMother.list(4, { status: 'active', discount: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BundlesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBundlesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestBundleWidget);
    return repository;
  }
});
