import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SignaturePad } from './signature-pad';

describe(SignaturePad, () => {
  it('turns what was drawn into a picture', async () => {
    const { drawLine, getPicture } = mountSignaturePad();

    await drawLine();

    expect(getPicture()).toContain('<path d="M10 20L110 60"');
  });

  it('adds strokes to the same signature', async () => {
    const { drawLine, getPicture } = mountSignaturePad();

    await drawLine();
    await drawLine();

    expect(getPicture()).toContain('d="M10 20L110 60M10 20L110 60"');
  });

  it('signs with a typed name', async () => {
    const { findName, getPicture } = mountSignaturePad();

    await userEvent.type(await findName(), 'Kim <3');

    expect(getPicture()).toContain('>Kim &lt;3</text>');
    expect((await findName()).value).toBe('Kim <3');
  });

  it('starts over and lets the keyboard go on', async () => {
    const { drawLine, findName, signature } = mountSignaturePad();
    await drawLine();

    await userEvent.click(await screen.findByRole('button', { name: 'Clear' }));

    expect(signature()).toBe('');
    expect(document.activeElement).toBe(await findName());
    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });

  it('ignores the pen while disabled', async () => {
    const { disabled, drawLine, findName, signature } = mountSignaturePad();
    disabled.set(true);
    const name = await findName();
    await expect.poll(() => name.disabled).toBe(true);

    await drawLine();

    expect(signature()).toBe('');
  });
});

function mountSignaturePad() {
  const signature = signal('');
  const disabled = signal(false);

  TestBed.createComponent(SignaturePad, {
    bindings: [
      twoWayBinding('value', signature),
      inputBinding('disabled', disabled),
      inputBinding('clearLabel', () => 'Clear'),
      inputBinding('nameLabel', () => 'Or type your name'),
    ],
  });

  return {
    disabled,
    signature,
    /** The SVG inside the picture. */
    getPicture: () => decodeURIComponent(signature()),
    findName: () =>
      screen.findByRole<HTMLInputElement>('textbox', {
        name: 'Or type your name',
      }),
    drawLine: async () => {
      const target = await screen.findByTestId('pad');
      await userEvent.pointer([
        {
          keys: '[MouseLeft>]',
          target,
          coords: { clientX: 10, clientY: 20 },
        },
        { target, coords: { clientX: 110, clientY: 60 } },
        { keys: '[/MouseLeft]' },
      ]);
    },
  };
}
