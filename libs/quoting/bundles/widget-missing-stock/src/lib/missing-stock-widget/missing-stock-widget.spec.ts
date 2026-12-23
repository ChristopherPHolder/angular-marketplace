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
  BundlesSeed,
  provideBundlesFakes,
} from '@marketplace/quoting/bundles/testing';
import { MissingStockWidget } from '../missing-stock-widget/missing-stock-widget';

describe(MissingStockWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountMissingStock({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every part can be sold');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMissingStock({ seed: { items: [] } });

    const words = await screen.findByText('Every part can be sold');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMissingStock({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMissingStock();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMissingStock({
    seed = { items: itemMother.list(4, { status: 'review' }) },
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
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MissingStockWidget);
    return repository;
  }
});
