import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import {
  StoreCreditSeed,
  provideStoreCreditFakes,
} from '@marketplace/rewards/store-credit/testing';
import { IssuedTodayWidget } from '../issued-today-widget/issued-today-widget';

describe(IssuedTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountIssuedToday({ options: { count: 2 } });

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
    mountIssuedToday({ label: 'In a tab' });

    await screen.findAllByText(ledgerEntryMother.list(1)[0].text);
    expect(screen.queryByRole('heading', { name: 'Issued lately' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountIssuedToday({
      seed: { ledgerEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No credit was issued');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountIssuedToday({ seed: { ledgerEntries: [] } });

    const words = await screen.findByText('No credit was issued');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountIssuedToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountIssuedToday();

    expect(
      (await screen.findAllByText(ledgerEntryMother.list(1)[0].text)).length,
    ).toBeGreaterThan(0);
  });

  function mountIssuedToday({
    seed = {
      ledgerEntries: ledgerEntryMother.list(4, {
        status: 'posted',
        bookedOn: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StoreCreditSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStoreCreditFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(LedgerEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(IssuedTodayWidget);
    return repository;
  }
});
