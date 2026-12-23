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
  PayoutRunsSeed,
  providePayoutRunsFakes,
} from '@marketplace/commissions/payout-runs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { PayoutRunsPage } from '../payout-runs-page/payout-runs-page';

describe(PayoutRunsPage, () => {
  it('shows what there is', async () => {
    const payouts = payoutMother.list(3, {});
    await openPage({ payouts });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Payout runs' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(payoutTitle(payouts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ payouts: payoutMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const payouts = payoutMother.list(1, {});
    await openPage({ payouts }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PayoutRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(payoutTitle(payouts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ payouts: payoutMother.list(2, { status: 'scheduled' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as sent (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PayoutRepositoryFake)
          .getPayouts()
          .map(({ status }) => status),
      )
      .toEqual(['sent', 'sent']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = payoutMother.list(2);
    await openPage(
      {
        payouts: [
          { ...first, status: 'scheduled' },
          { ...second, status: 'held' },
        ],
      },
      '?status=held',
    );

    expect(
      (await screen.findAllByText(payoutTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(payoutTitle(first))).toEqual([]);
  });

  async function openPage(seed: PayoutRunsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePayoutRunsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PayoutRunsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PayoutRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
