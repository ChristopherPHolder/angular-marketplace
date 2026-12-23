import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/finance/today/testing';
import { FinanceTodayPage } from '../finance-today-page/finance-today-page';

describe(FinanceTodayPage, () => {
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

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Before you close the day' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: TodaySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideTodayFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(LedgerEntryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FinanceTodayPage);
    return fake;
  }
});
