import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CatalogsSeed,
  provideCatalogsFakes,
} from '@marketplace/contract-pricing/catalogs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import { CatalogPreviewWidget } from '../catalog-preview-widget/catalog-preview-widget';

describe(CatalogPreviewWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCatalogPreview({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(catalogMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCatalogPreview({ label: 'In a tab' });

    await screen.findAllByText(catalogMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Catalogs for customers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCatalogPreview({
      seed: { catalogs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No catalog is published');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCatalogPreview({ seed: { catalogs: [] } });

    const words = await screen.findByText('No catalog is published');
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
      (await screen.findAllByText(catalogMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCatalogPreview({
    seed = {
      catalogs: catalogMother.list(4, {
        status: 'published',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CatalogRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CatalogPreviewWidget);
    return repository;
  }
});
