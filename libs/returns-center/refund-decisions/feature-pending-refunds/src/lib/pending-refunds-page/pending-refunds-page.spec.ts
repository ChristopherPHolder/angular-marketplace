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
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  RefundDecisionsSeed,
  provideRefundDecisionsFakes,
} from '@marketplace/returns-center/refund-decisions/testing';
import { PendingRefundsPage } from '../pending-refunds-page/pending-refunds-page';

describe(PendingRefundsPage, () => {
  it('shows what there is', async () => {
    const payments = paymentMother.list(3, { status: 'disputed' });
    await openPage({ payments });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Pending refunds' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(paymentTitle(payments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { payments: paymentMother.list(2, { status: 'disputed' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const payments = paymentMother.list(1, { status: 'disputed' });
    await openPage({ payments }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PaymentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(paymentTitle(payments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ payments: paymentMother.list(2, { status: 'disputed' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay it back (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PaymentRepositoryFake)
          .getPayments()
          .map(({ status }) => status),
      )
      .toEqual(['refunded', 'refunded']);
  });

  async function openPage(
    seed: RefundDecisionsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRefundDecisionsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PendingRefundsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PaymentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
