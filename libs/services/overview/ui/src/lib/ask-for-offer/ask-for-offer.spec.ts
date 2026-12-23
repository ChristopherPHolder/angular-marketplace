import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { AskForOffer } from './ask-for-offer';

describe(AskForOffer, () => {
  it('asks again after it didn’t work', async () => {
    const asked = vi.fn();
    TestBed.configureTestingModule({ providers: [provideMarket({})] });
    TestBed.createComponent(AskForOffer, {
      bindings: [
        inputBinding('label', () => 'Ask for this cover'),
        inputBinding('problem', () => 'Nobody was there'),
        outputBinding('asked', asked),
      ],
    });

    const problem = await screen.findByText('Nobody was there');
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for this cover' }),
    );

    expect(problem).toBeInstanceOf(HTMLElement);
    expect(asked).toHaveBeenCalledOnce();
  });
});
