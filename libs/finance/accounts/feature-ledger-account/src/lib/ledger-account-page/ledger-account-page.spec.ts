import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  LedgerAccountStatus,
  ledgerAccountTitle,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
} from '@marketplace/entities/ledger-account/testing';
import { provideAccountsFakes } from '@marketplace/finance/accounts/testing';
import { LedgerAccountPage } from '../ledger-account-page/ledger-account-page';

describe(LedgerAccountPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(ledgerAccountTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(ledgerAccountTitle(ONE));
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
      (await screen.findAllByText(ledgerAccountTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(await screen.findByRole('button', { name: 'Lock' }));

    await expect
      .poll(() => fake.getLedgerAccounts())
      .toMatchObject([{ status: 'locked' }]);
  });

  const ONE = ledgerAccountMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: LedgerAccountStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideAccountsFakes({ ledgerAccounts: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(LedgerAccountRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(LedgerAccountPage);
    return fake;
  }
});
