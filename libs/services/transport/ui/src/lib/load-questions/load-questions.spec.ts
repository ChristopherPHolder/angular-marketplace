import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LoadQuestions } from './load-questions';

describe(LoadQuestions, () => {
  it('says only what changed', async () => {
    const changes: unknown[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(LoadQuestions, {
      bindings: [
        inputBinding('load', () => ({
          kilograms: 400,
          canRoll: true,
          hasStairs: false,
        })),
        outputBinding('changed', (change) => changes.push(change)),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'It rolls by itself' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(changes).toEqual([{ canRoll: false }, { kilograms: 450 }]);
  });
});
