import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CodeStep } from './code-step';

describe(CodeStep, () => {
  it('goes on by itself after the last digit', async () => {
    const { entered } = mount({ from: 'mail', email: 'ada@mail.invalid' });

    await userEvent.type(
      await screen.findByLabelText(/The six digits/),
      '123456',
    );

    expect(entered).toHaveBeenCalledExactlyOnceWith('123456');
    expect(screen.getByText(/ada@mail.invalid/)).toBeInstanceOf(HTMLElement);
  });

  it('takes a recovery code from somebody without their phone', async () => {
    const { entered } = mount({ from: 'app' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I don’t have my phone' }),
    );
    await userEvent.type(
      await screen.findByLabelText(/recovery codes/),
      'abcde-fghjk',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    expect(entered).toHaveBeenCalledExactlyOnceWith('abcde-fghjk');
  });

  it('sends another e-mail', async () => {
    const { again } = mount({ from: 'mail' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send me a new code' }),
    );

    expect(again).toHaveBeenCalledOnce();
  });

  function mount({
    from,
    email = '',
  }: {
    from: 'mail' | 'app';
    email?: string;
  }) {
    const entered = vi.fn<(code: string) => void>();
    const again = vi.fn<() => void>();
    TestBed.createComponent(CodeStep, {
      bindings: [
        inputBinding('from', () => from),
        inputBinding('email', () => email),
        outputBinding('entered', entered),
        outputBinding('again', again),
      ],
    });
    return { entered, again };
  }
});
