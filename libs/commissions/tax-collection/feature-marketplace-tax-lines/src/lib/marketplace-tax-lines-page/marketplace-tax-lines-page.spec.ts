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
  TaxCollectionSeed,
  provideTaxCollectionFakes,
} from '@marketplace/commissions/tax-collection/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import { MarketplaceTaxLinesPage } from '../marketplace-tax-lines-page/marketplace-tax-lines-page';

describe(MarketplaceTaxLinesPage, () => {
  it('shows what there is', async () => {
    const ledgerEntries = ledgerEntryMother.list(3, {});
    await openPage({ ledgerEntries });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Marketplace tax lines',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(ledgerEntryTitle(ledgerEntries[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      ledgerEntries: [
        ledgerEntryMother.build({ id: 'demo:1', text: 'Lantern' }),
        ledgerEntryMother.build({ id: 'demo:2', text: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { ledgerEntries: ledgerEntryMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const ledgerEntries = ledgerEntryMother.list(1, {});
    await openPage({ ledgerEntries }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LedgerEntryRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(ledgerEntryTitle(ledgerEntries[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      ledgerEntries: ledgerEntryMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(LedgerEntryRepositoryFake)
          .getLedgerEntries()
          .map(({ status }) => status),
      )
      .toEqual(['posted', 'posted']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = ledgerEntryMother.list(2);
    await openPage(
      {
        ledgerEntries: [
          { ...first, status: 'draft' },
          { ...second, status: 'posted' },
        ],
      },
      '?status=posted',
    );

    expect(
      (await screen.findAllByText(ledgerEntryTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(ledgerEntryTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: TaxCollectionSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTaxCollectionFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: MarketplaceTaxLinesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LedgerEntryRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
