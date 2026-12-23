import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { catalogTitle } from '@marketplace/entities/catalog/model';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import {
  LineSheetsSeed,
  provideLineSheetsFakes,
} from '@marketplace/wholesale/line-sheets/testing';
import { LineSheetsPage } from '../line-sheets-page/line-sheets-page';

describe(LineSheetsPage, () => {
  it('shows what there is', async () => {
    const catalogs = catalogMother.list(3, {});
    await openPage({ catalogs });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Line sheets' }),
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

  it('does the same with several at once', async () => {
    await openPage({ catalogs: catalogMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CatalogRepositoryFake)
          .getCatalogs()
          .map(({ status }) => status),
      )
      .toEqual(['published', 'published']);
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

  async function openPage(seed: LineSheetsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLineSheetsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: LineSheetsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CatalogRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
