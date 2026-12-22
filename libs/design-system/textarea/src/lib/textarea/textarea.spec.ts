import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form, maxLength, required } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TextareaCount } from '../textarea-count/textarea-count';
import { Textarea } from './textarea';

describe(Textarea, () => {
  it('writes to the form and shows what the form holds', async () => {
    const { review } = mountTextarea();
    const field = await findField();

    await userEvent.type(field, 'Nice');
    expect(review().text).toBe('Nice');

    review.set({ text: 'Too small' });
    await expect.poll(() => field.value).toBe('Too small');
  });

  it('stops at the most the form allows', async () => {
    const { review } = mountTextarea();

    await userEvent.type(await findField(), 'Fits really well');

    expect(review().text).toBe('Fits reall');
  });

  it('counts, and reads the count out only near the end', async () => {
    mountTextarea();
    const field = await findField();

    await userEvent.type(field, 'Nice');
    await expect.poll(getCounts).toEqual(['4 / 10', '']);

    await userEvent.type(field, ' shoe');
    await expect.poll(getCounts).toEqual(['9 / 10', '9 / 10']);
  });

  it('is invalid when the form says so', async () => {
    mountTextarea();

    await expect
      .poll(() => screen.getByRole('textbox').getAttribute('aria-invalid'))
      .toBe('true');
  });
});

@Component({
  imports: [Textarea, TextareaCount, FormField],
  template: `
    <textarea
      dsTextarea
      #text="dsTextarea"
      aria-label="Review"
      [formField]="form.text"
    ></textarea>
    <ds-textarea-count data-testid="count" [for]="text" />
  `,
})
class TextareaHost {
  readonly review = signal({ text: '' });
  protected readonly form = form(this.review, (path) => {
    required(path.text);
    maxLength(path.text, 10);
  });
}

function mountTextarea() {
  return TestBed.createComponent(TextareaHost).componentInstance;
}

function findField() {
  return screen.findByRole<HTMLTextAreaElement>('textbox', { name: 'Review' });
}

/** What is seen, then what is read out. */
function getCounts() {
  return Array.from(screen.getByTestId('count').children, (count) =>
    count.textContent?.trim(),
  );
}
