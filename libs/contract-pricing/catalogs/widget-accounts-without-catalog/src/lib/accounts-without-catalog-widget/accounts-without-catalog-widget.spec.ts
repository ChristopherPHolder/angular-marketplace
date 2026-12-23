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
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { AccountsWithoutCatalogWidget } from '../accounts-without-catalog-widget/accounts-without-catalog-widget';

describe(AccountsWithoutCatalogWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountAccountsWithoutCatalog({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every account has a catalog');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAccountsWithoutCatalog({ seed: { companies: [] } });

    const words = await screen.findByText('Every account has a catalog');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAccountsWithoutCatalog({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAccountsWithoutCatalog();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountAccountsWithoutCatalog({
    seed = { companies: companyMother.list(4, { status: 'prospect' }) },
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
    const repository = TestBed.inject(CompanyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AccountsWithoutCatalogWidget);
    return repository;
  }
});
