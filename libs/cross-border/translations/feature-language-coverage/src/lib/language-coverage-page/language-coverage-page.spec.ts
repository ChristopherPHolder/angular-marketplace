import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  TranslationsSeed,
  provideTranslationsFakes,
} from '@marketplace/cross-border/translations/testing';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { LanguageCoveragePage } from '../language-coverage-page/language-coverage-page';

describe(LanguageCoveragePage, () => {
  it('shows the newest', async () => {
    openPage({ listings: [listingMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          listingTitle(listingMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ listings: listingMother.list(3, { status: 'draft' }) });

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
    openPage({ listings: [] });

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
      (await screen.findAllByText(listingTitle(listingMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Listing translations/ })
      ).getAttribute('href'),
    ).toBe('/wheels/cross-border/translations');
  });

  function openPage(seed: TranslationsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTranslationsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(LanguageCoveragePage);
    return fake;
  }
});
