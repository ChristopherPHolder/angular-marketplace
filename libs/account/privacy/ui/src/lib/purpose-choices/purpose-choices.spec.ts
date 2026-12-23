import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Purpose } from '@marketplace/core/consent/util';
import { PurposeChoices } from './purpose-choices';

describe(PurposeChoices, () => {
  it('changes only what somebody touches', async () => {
    const allowed = signal<readonly Purpose[]>(['suggestions']);
    TestBed.createComponent(PurposeChoices, {
      bindings: [
        inputBinding('purposes', () => ['measuring', 'suggestions']),
        twoWayBinding('allowed', allowed),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Count what people use' }),
    );
    expect(allowed()).toEqual(['suggestions', 'measuring']);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Suggest what fits you' }),
    );
    expect(allowed()).toEqual(['measuring']);
  });

  it('is honest about what can’t be switched off', async () => {
    TestBed.createComponent(PurposeChoices, {
      bindings: [
        inputBinding('purposes', () => []),
        inputBinding('allowed', () => []),
      ],
    });

    const needed = await screen.findByRole('switch', {
      name: 'What the pages need to work',
    });

    expect(needed).toHaveProperty('checked', true);
    expect(needed).toHaveProperty('disabled', true);
  });
});
