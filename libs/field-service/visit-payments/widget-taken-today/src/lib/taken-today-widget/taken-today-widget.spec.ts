import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  VisitPaymentsSeed,
  provideVisitPaymentsFakes,
} from '@marketplace/field-service/visit-payments/testing';
import { TakenTodayWidget } from '../taken-today-widget/taken-today-widget';

describe(TakenTodayWidget, () => {
  it('names the groups and what they come to', async () => {
    mountTakenToday();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountTakenToday({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountTakenToday({ seed: { payments: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was taken');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTakenToday({ seed: { payments: [] } });

    const words = await screen.findByText('Nothing was taken');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTakenToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTakenToday({
    seed = { payments: paymentMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VisitPaymentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisitPaymentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PaymentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TakenTodayWidget);
    return repository;
  }
});
