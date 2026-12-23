import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { InsuranceQuestions } from './insurance-questions';

describe(InsuranceQuestions, () => {
  it('says only what changed', async () => {
    const { changed } = mountQuestions();

    await userEvent.click(await screen.findByRole('radio', { name: 'A home' }));
    await userEvent.click(screen.getByRole('radio', { name: '€500' }));

    expect(changed.mock.calls).toEqual([[{ kind: 'home' }], [{ excess: 500 }]]);
  });

  it('asks nothing that the page of a listing says already', async () => {
    mountQuestions(true);

    await screen.findByText('You pay yourself each time');

    expect(screen.queryByText('What is it worth?')).toBeNull();
  });

  function mountQuestions(known = false) {
    const changed = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(InsuranceQuestions, {
      bindings: [
        inputBinding('choice', () => ({
          cover: 'Comfort',
          kind: 'device',
          worth: 1000,
          claims: 0,
          excess: 150,
        })),
        inputBinding('known', () => known),
        outputBinding('changed', changed),
      ],
    });
    return { changed };
  }
});
