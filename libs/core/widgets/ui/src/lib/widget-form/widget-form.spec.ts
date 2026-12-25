import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WidgetForm } from './widget-form';

const options = {
  title: 'Get a sample',
  text: 'It costs nothing.',
  submit: 'Send me one',
  thanks: 'It is on the list',
};
const questions = {
  fields: [
    { name: 'name', label: 'Your name', type: 'text' as const, required: true },
  ],
};

describe(WidgetForm, () => {
  it('sends the answers and says thank you', async () => {
    const send = vi.fn(() => Promise.resolve());
    mountForm({ send });

    await userEvent.type(await screen.findByLabelText('Your name'), 'Ada');
    await userEvent.click(screen.getByRole('button', { name: 'Send me one' }));

    expect(await screen.findByText('It is on the list')).toBeInstanceOf(
      HTMLElement,
    );
    expect(send).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ name: 'Ada' }),
    );
  });

  it('keeps the answers when that didn’t work', async () => {
    mountForm({ send: () => Promise.reject(new Error('No connection')) });

    await userEvent.type(await screen.findByLabelText('Your name'), 'Ada');
    await userEvent.click(screen.getByRole('button', { name: 'Send me one' }));

    expect(await screen.findByRole('alert')).toBeInstanceOf(HTMLElement);
    expect(screen.getByLabelText('Your name')).toHaveProperty('value', 'Ada');
  });

  it('needs something it is about', async () => {
    mountForm({ isMissing: true });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountForm({
    send = () => Promise.resolve(),
    isMissing = false,
  }: {
    readonly send?: (answers: object) => Promise<unknown>;
    readonly isMissing?: boolean;
  }) {
    TestBed.createComponent(WidgetForm, {
      bindings: [
        inputBinding('options', () => options),
        inputBinding('questions', () => questions),
        inputBinding('send', () => send),
        inputBinding('isMissing', () => isMissing),
      ],
    });
  }
});
