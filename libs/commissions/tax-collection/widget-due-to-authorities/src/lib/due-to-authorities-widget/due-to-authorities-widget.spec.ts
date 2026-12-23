import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TaxCollectionSeed,
  provideTaxCollectionFakes,
} from '@marketplace/commissions/tax-collection/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import { DueToAuthoritiesWidget } from '../due-to-authorities-widget/due-to-authorities-widget';

describe(DueToAuthoritiesWidget, () => {
  it('names the groups and what they come to', async () => {
    mountDueToAuthorities();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountDueToAuthorities({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountDueToAuthorities({
      seed: { ledgerEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDueToAuthorities({ seed: { ledgerEntries: [] } });

    const words = await screen.findByText('Nothing is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDueToAuthorities({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDueToAuthorities({
    seed = { ledgerEntries: ledgerEntryMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TaxCollectionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTaxCollectionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(LedgerEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DueToAuthoritiesWidget);
    return repository;
  }
});
