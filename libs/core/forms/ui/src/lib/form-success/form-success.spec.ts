import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FormSuccess } from './form-success';

describe(FormSuccess, () => {
  it('takes the keyboard to the good news', async () => {
    mountSuccess();

    const heading = await screen.findByRole('heading', {
      name: 'We have it.',
    });

    await expect.poll(() => document.activeElement).toBe(heading);
  });

  it('starts another one', async () => {
    const again = mountSuccess();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Do another one' }),
    );

    expect(again).toHaveBeenCalledOnce();
  });

  function mountSuccess() {
    const again = vi.fn<() => void>();
    TestBed.createComponent(FormSuccess, {
      bindings: [
        inputBinding('heading', () => 'We have it.'),
        outputBinding('again', again),
      ],
    });
    return again;
  }
});
