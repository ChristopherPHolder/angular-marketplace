import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PolicyHint } from '@marketplace/operations/moderation/util';
import { PolicyHints } from './policy-hints';

const HINT: PolicyHint = {
  id: 'pictures:few',
  field: 'pictures',
  isSerious: true,
  label: 'Only {count} of {fewest} pictures',
  values: { count: 1, fewest: 3 },
  reason: 'pictures',
};

describe(PolicyHints, () => {
  it('turns a hint into the reason to say no', async () => {
    const used = mountHints([HINT]);
    await screen.findByText('Only 1 of 3 pictures');

    await userEvent.click(
      screen.getByRole('button', { name: 'Say no because of this' }),
    );

    expect(used).toHaveBeenCalledExactlyOnceWith(HINT);
  });

  it('only tells what it found once it is decided', async () => {
    mountHints([HINT], false);
    await screen.findByText('Only 1 of 3 pictures');

    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountHints(hints: readonly PolicyHint[], canUse = true) {
    const used = vi.fn<(hint: PolicyHint) => void>();
    TestBed.createComponent(PolicyHints, {
      bindings: [
        inputBinding('hints', () => hints),
        inputBinding('canUse', () => canUse),
        outputBinding('used', used),
      ],
    });
    return used;
  }
});
