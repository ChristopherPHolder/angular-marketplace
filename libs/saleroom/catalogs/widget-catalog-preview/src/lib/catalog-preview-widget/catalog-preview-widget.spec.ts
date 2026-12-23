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
  CatalogsSeed,
  provideCatalogsFakes,
} from '@marketplace/saleroom/catalogs/testing';
import { CatalogPreviewWidget } from '../catalog-preview-widget/catalog-preview-widget';

describe(CatalogPreviewWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCatalogPreview({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(lotMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCatalogPreview({ label: 'In a tab' });

    await screen.findAllByText(lotMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'From the catalog' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCatalogPreview({ seed: { lots: [] } });

    const words = await screen.findByText('The catalog is still being written');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCatalogPreview({ seed: { lots: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('The catalog is still being written');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCatalogPreview({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCatalogPreview();

    expect(
      (await screen.findAllByText(lotMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountCatalogPreview({
    seed = { lots: lotMother.list(4, { number: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CatalogsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCatalogsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LotRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CatalogPreviewWidget);
    return repository;
  }
});
