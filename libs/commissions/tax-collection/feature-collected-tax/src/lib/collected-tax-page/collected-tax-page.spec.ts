import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TaxCollectionSeed,
  provideTaxCollectionFakes,
} from '@marketplace/commissions/tax-collection/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import { CollectedTaxPage } from '../collected-tax-page/collected-tax-page';

describe(CollectedTaxPage, () => {
  it('shows the newest', async () => {
    openPage({ ledgerEntries: [ledgerEntryMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          ledgerEntryTitle(ledgerEntryMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ ledgerEntries: ledgerEntryMother.list(3, { status: 'draft' }) });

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
    openPage({ ledgerEntries: [] });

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
      (
        await screen.findAllByText(
          ledgerEntryTitle(ledgerEntryMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Marketplace tax lines/ })
      ).getAttribute('href'),
    ).toBe('/wheels/commissions/tax-collection');
  });

  function openPage(seed: TaxCollectionSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTaxCollectionFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(LedgerEntryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CollectedTaxPage);
    return fake;
  }
});
