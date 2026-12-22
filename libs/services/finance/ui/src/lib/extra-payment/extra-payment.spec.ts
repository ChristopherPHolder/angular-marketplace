import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ExtraPayment } from './extra-payment';

describe(ExtraPayment, () => {
  it('says how much sooner it is done and what that saves', async () => {
    const { extra } = mountExtraPayment();
    const slider = await screen.findByRole('slider');

    fireEvent.input(slider, { target: { value: '100' } });

    expect(
      await screen.findByText(
        'You are done 13 months earlier and save €439.65.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(extra()).toBe(100);
  });

  it('asks to play with it while there is nothing extra', async () => {
    mountExtraPayment();

    expect(
      await screen.findByText('Move it to see how much sooner you are done.'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountExtraPayment() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const extra = signal(0);
    TestBed.createComponent(ExtraPayment, {
      bindings: [
        inputBinding('loan', () => LOAN),
        twoWayBinding('extra', extra),
      ],
    });
    return { extra };
  }
});

const LOAN = { amount: 12_000, months: 48, interest: 6 };
