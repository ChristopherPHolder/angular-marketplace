import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import {
  HostedCatalogsSeed,
  provideHostedCatalogsFakes,
} from '@marketplace/procurement/hosted-catalogs/testing';
import { CatalogsToRenewWidget } from '../catalogs-to-renew-widget/catalogs-to-renew-widget';

describe(CatalogsToRenewWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCatalogsToRenew({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(catalogMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCatalogsToRenew({ label: 'In a tab' });

    await screen.findAllByText(catalogMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Catalogs to renew' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCatalogsToRenew({
      seed: { catalogs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No catalog is about to run out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCatalogsToRenew({ seed: { catalogs: [] } });

    const words = await screen.findByText('No catalog is about to run out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCatalogsToRenew({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCatalogsToRenew();

    expect(
      (await screen.findAllByText(catalogMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCatalogsToRenew({
    seed = {
      catalogs: catalogMother.list(4, {
        status: 'published',
        validUntil: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HostedCatalogsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHostedCatalogsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CatalogRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CatalogsToRenewWidget);
    return repository;
  }
});
