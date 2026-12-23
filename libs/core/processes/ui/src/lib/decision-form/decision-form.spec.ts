import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Decision, DecisionChoice, DecisionForm } from './decision-form';

const CHOICES: readonly DecisionChoice[] = [
  { value: 'live', label: 'Approve', variant: 'primary' },
  {
    value: 'rejected',
    label: 'Reject',
    reasons: [
      { value: 'pictures', label: 'Pictures', words: 'Please add pictures.' },
      { value: 'copied', label: 'Copied', words: 'Please use your own words.' },
    ],
  },
];

describe(DecisionForm, () => {
  it('says yes at once', async () => {
    const { decided } = mountDecision();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
    );

    expect(decided).toHaveBeenCalledExactlyOnceWith({ value: 'live' });
  });

  it('says no with a reason and words of its own', async () => {
    const { decided } = mountDecision();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reject' }),
    );
    expect(
      await screen.findByRole('button', { name: 'Reject' }),
    ).toHaveProperty('disabled', true);

    await userEvent.click(await screen.findByRole('radio', { name: 'Copied' }));
    const words = await screen.findByLabelText('What they will read');
    expect(words).toHaveProperty('value', 'Please use your own words.');
    await userEvent.type(words, ' Thank you!');
    await userEvent.click(screen.getByRole('button', { name: 'Reject' }));

    expect(decided).toHaveBeenCalledExactlyOnceWith({
      value: 'rejected',
      reason: 'copied',
      words: 'Please use your own words. Thank you!',
    });
  });

  it('can be opened from outside, and goes back without a decision', async () => {
    const { decided, asking } = mountDecision();
    asking.set('rejected');
    await screen.findByRole('radiogroup', { name: 'Why?' });

    await userEvent.click(screen.getByRole('button', { name: 'Back' }));

    await screen.findByRole('button', { name: 'Approve' });
    expect(asking()).toBeUndefined();
    expect(decided).not.toHaveBeenCalled();
  });

  it('starts with a reason that is likely', async () => {
    const { decided } = mountDecision(
      CHOICES.map((choice) => ({ ...choice, likely: 'pictures' })),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reject' }),
    );
    await screen.findByLabelText('What they will read');

    await userEvent.click(screen.getByRole('button', { name: 'Reject' }));

    expect(decided).toHaveBeenCalledExactlyOnceWith({
      value: 'rejected',
      reason: 'pictures',
      words: 'Please add pictures.',
    });
  });

  function mountDecision(choices = CHOICES) {
    const decided = vi.fn<(decision: Decision) => void>();
    const asking = signal<string | undefined>(undefined);
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' })],
    });
    TestBed.createComponent(DecisionForm, {
      bindings: [
        inputBinding('choices', () => choices),
        twoWayBinding('asking', asking),
        outputBinding('decided', decided),
      ],
    });
    return { decided, asking };
  }
});
