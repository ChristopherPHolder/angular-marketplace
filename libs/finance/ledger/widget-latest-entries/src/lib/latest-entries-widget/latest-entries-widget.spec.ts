import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import {
  LedgerSeed,
  provideLedgerFakes,
} from '@marketplace/finance/ledger/testing';
import { LatestEntriesWidget } from '../latest-entries-widget/latest-entries-widget';

describe(LatestEntriesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLatestEntries({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(ledgerEntryMother.list(4).map((one) => one.text)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLatestEntries({ label: 'In a tab' });

    await screen.findAllByText(ledgerEntryMother.list(1)[0].text);
    expect(
      screen.queryByRole('heading', { name: 'Latest entries' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLatestEntries({
      seed: { ledgerEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is booked yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLatestEntries({ seed: { ledgerEntries: [] } });

    const words = await screen.findByText('Nothing is booked yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLatestEntries({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['table', 'compact-rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountLatestEntries({ design });

      expect(
        (await screen.findAllByText(ledgerEntryMother.list(1)[0].text)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountLatestEntries({
    seed = { ledgerEntries: ledgerEntryMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LedgerSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLedgerFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LedgerEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LatestEntriesWidget);
    return repository;
  }
});
