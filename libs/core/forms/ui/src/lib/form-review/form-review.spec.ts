import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { FormStep } from '@marketplace/core/forms/util';
import { FormReview } from './form-review';

const HISTORY: FormStep = {
  name: 'History',
  schema: {
    fields: [
      {
        name: 'services',
        label: 'Services',
        type: 'rows',
        columns: [
          { name: 'day', label: 'Day', type: 'date' },
          { name: 'distance', label: 'Distance', type: 'number', unit: 'km' },
          { name: 'paid', label: 'Paid', type: 'yes-no' },
          {
            name: 'by',
            label: 'Who did it',
            type: 'text',
            options: [{ value: 'dealer', label: 'The dealer' }],
          },
        ],
      },
    ],
  },
};

describe(FormReview, () => {
  it('reads the lines of a table one after the other', async () => {
    mountReview({
      services: ['2024-03-01 | 84000 | yes | dealer', '| 91000 | no |'],
    });

    expect(
      await screen.findByText(
        'Mar 1, 2024, 84,000 km, Paid, The dealer; 91,000 km',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says that nothing was filled in when there is no line', async () => {
    mountReview({ services: [] });

    expect(await screen.findByText('Nothing filled in')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountReview(answers: Record<string, unknown>) {
    TestBed.createComponent(FormReview, {
      bindings: [
        inputBinding('steps', () => [HISTORY]),
        inputBinding('answers', () => answers),
      ],
    });
  }
});
