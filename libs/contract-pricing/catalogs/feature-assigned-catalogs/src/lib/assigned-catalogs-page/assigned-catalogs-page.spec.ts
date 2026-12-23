import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CatalogsSeed,
  provideCatalogsFakes,
} from '@marketplace/contract-pricing/catalogs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { catalogTitle } from '@marketplace/entities/catalog/model';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import { AssignedCatalogsPage } from '../assigned-catalogs-page/assigned-catalogs-page';

describe(AssignedCatalogsPage, () => {
  it('shows what there is', async () => {
    const catalogs = catalogMother.list(3, {});
    await openPage({ catalogs });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Assigned catalogs',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(catalogTitle(catalogs[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      catalogs: [
        catalogMother.build({ id: 'demo:1', name: 'Lantern' }),
        catalogMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ catalogs: catalogMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const catalogs = catalogMother.list(1, {});
    await openPage({ catalogs }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CatalogRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(catalogTitle(catalogs[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ catalogs: catalogMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(CatalogRepositoryFake).getCatalogs().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = catalogMother.list(2);
    await openPage(
      {
        catalogs: [
          { ...first, status: 'draft' },
          { ...second, status: 'published' },
        ],
      },
      '?status=published',
    );

    expect(
      (await screen.findAllByText(catalogTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(catalogTitle(first))).toEqual([]);
  });

  async function openPage(seed: CatalogsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AssignedCatalogsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CatalogRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
