import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  SellerSupportSeed,
  provideSellerSupportFakes,
} from '@marketplace/seller-success/seller-support/testing';
import { CallbackSlotWidget } from '../callback-slot-widget/callback-slot-widget';

describe(CallbackSlotWidget, () => {
  it('counts down to the next one', async () => {
    mountCallbackSlot();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountCallbackSlot({ seed: { cases: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No answer is due')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountCallbackSlot({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No answer is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCallbackSlot({ seed: { cases: [] } });

    const words = await screen.findByText('No answer is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCallbackSlot({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCallbackSlot({
    seed = {
      cases: [
        caseMother.build({ id: 'demo:1', answerBy: '2030-05-04T10:00:00Z' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellerSupportSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSellerSupportFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CallbackSlotWidget);
    return repository;
  }
});
