import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConditionChoice } from './condition-choice';

describe(ConditionChoice, () => {
  it('says what each word means, and which one somebody means', async () => {
    const chosen: string[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(ConditionChoice, {
      bindings: [
        inputBinding('condition', () => 'good'),
        outputBinding<string>('changed', (one) => chosen.push(one)),
      ],
    });

    await userEvent.click(
      await screen.findByRole('radio', { name: /Needs work/ }),
    );

    expect(chosen).toEqual(['needs-work']);
  });
});
