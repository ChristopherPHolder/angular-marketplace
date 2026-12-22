import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LoanWish } from '@marketplace/services/finance/util';
import { LoanQuestions } from './loan-questions';

describe(LoanQuestions, () => {
  it('lets people pay over more years for a home', async () => {
    mountQuestions({ price: 420_000, down: 85_000, months: 240 });

    const months = await screen.findByRole<HTMLInputElement>('slider', {
      name: 'You pay it back over',
    });

    expect(months.max).toBe('420');
  });

  it('says what changed', async () => {
    const { changed } = mountQuestions(CAR);

    fireEvent.input(
      await screen.findByRole('slider', { name: 'You pay at once' }),
      { target: { value: '5000' } },
    );

    expect(changed).toHaveBeenLastCalledWith({ down: 5000 });
  });

  it('waits until a price makes sense', async () => {
    const { changed } = mountQuestions(CAR);
    const price = await screen.findByRole('spinbutton', { name: 'Price' });

    await userEvent.clear(price);
    await userEvent.type(price, '9500');
    await userEvent.tab();

    expect(changed.mock.calls).toEqual([[{ price: 950 }], [{ price: 9500 }]]);
  });

  function mountQuestions(wish: LoanWish) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const changed = vi.fn<(changes: Partial<LoanWish>) => void>();
    TestBed.createComponent(LoanQuestions, {
      bindings: [
        inputBinding('wish', () => wish),
        outputBinding('changed', changed),
      ],
    });
    return { changed };
  }
});

const CAR: LoanWish = { price: 18_000, down: 3500, months: 48 };
