import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { providePayoutRunsFakes } from '@marketplace/commissions/payout-runs/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PayoutStatus, payoutTitle } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { PayoutRunPage } from '../payout-run-page/payout-run-page';

describe(PayoutRunPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(payoutTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(payoutTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(payoutTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'scheduled' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as sent' }),
    );

    await expect
      .poll(() => fake.getPayouts())
      .toMatchObject([{ status: 'sent' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Sales from')).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = payoutMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: PayoutStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        providePayoutRunsFakes({ payouts: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(PayoutRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PayoutRunPage);
    return fake;
  }
});
