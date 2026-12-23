import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { LineSheetReachPage } from '../line-sheet-reach-page/line-sheet-reach-page';

describe(LineSheetReachPage, () => {
  it('shows the newest', async () => {
    openPage({ catalogs: [catalogMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          catalogTitle(catalogMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ catalogs: catalogMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ catalogs: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(catalogTitle(catalogMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Line sheets/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/wholesale/line-sheets');
  });

  function openPage(seed: LineSheetsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLineSheetsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CatalogRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(LineSheetReachPage);
    return fake;
  }
});
