import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Answers, questions } from '@marketplace/product/calculators/util';
import { NumberQuestions } from './number-questions';

describe(NumberQuestions, () => {
  it('shows each answer with its unit, and tells what changed', () => {
    const said: Answers[] = [];
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    TestBed.createComponent(NumberQuestions, {
      bindings: [
        inputBinding('of', () =>
          questions().read([
            { name: 'way', label: 'A year', unit: 'km', max: 30_000 },
            { name: 'liter', label: 'One liter', unit: 'money', max: 4 },
          ]),
        ),
        inputBinding('answers', () => ({ way: 12_000, liter: 2 })),
        outputBinding<Answers>('said', (answers) => said.push(answers)),
      ],
    });
    TestBed.tick();
    const sliders = screen.getAllByRole<HTMLInputElement>('slider');
    expect(sliders.map((one) => one.getAttribute('aria-valuetext'))).toEqual([
      '12,000 km',
      '€2',
    ]);

    fireEvent.input(sliders[0], { target: { value: '9000' } });

    expect(said).toEqual([{ way: 9000 }]);
  });
});
