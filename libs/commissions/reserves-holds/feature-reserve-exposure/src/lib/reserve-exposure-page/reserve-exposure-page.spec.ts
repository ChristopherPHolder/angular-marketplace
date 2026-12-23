import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ReservesHoldsSeed,
  provideReservesHoldsFakes,
} from '@marketplace/commissions/reserves-holds/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { ReserveExposurePage } from '../reserve-exposure-page/reserve-exposure-page';

describe(ReserveExposurePage, () => {
  it('shows the newest', async () => {
    openPage({ payments: [paymentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          paymentTitle(paymentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ payments: paymentMother.list(3, { status: 'pending' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('In progress')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ payments: [] });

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
      (await screen.findAllByText(paymentTitle(paymentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Rolling reserves/ })
      ).getAttribute('href'),
    ).toBe('/wheels/commissions/reserves-holds');
  });

  function openPage(seed: ReservesHoldsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReservesHoldsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PaymentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReserveExposurePage);
    return fake;
  }
});
