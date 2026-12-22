import {
  Component,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { createFormSchema, fillInForm } from '@marketplace/core/forms/testing';
import {
  FieldProblem,
  FormValues,
  serverProblem,
  toOptions,
} from '@marketplace/core/forms/util';
import { CustomField } from '../custom-field/custom-field';
import { SchemaForm } from './schema-form';

describe(SchemaForm, () => {
  it('hands over the answers', async () => {
    const { submitted, send } = mountForm();

    await fillInForm({
      Title: 'Harbour loft',
      Rooms: 3,
      Heating: 'Gas',
      Extras: ['Lift'],
      Balcony: true,
    });
    await send();

    await expect
      .poll(() => submitted.mock.calls)
      .toEqual([
        [
          {
            title: 'Harbour loft',
            rooms: 3,
            heating: 'Gas',
            extras: ['Lift'],
            balcony: true,
          },
        ],
      ]);
  });

  it('asks on a scale and for an order', async () => {
    const { schema, submitted, send } = mountForm();
    schema.set({
      fields: [
        {
          name: 'likely',
          label: 'Would you come back?',
          type: 'scale',
          min: 1,
          max: 5,
          ends: ['Never', 'Tomorrow'],
        },
        {
          name: 'matters',
          label: 'What matters most?',
          type: 'ranking',
          options: toOptions(['Price', 'Speed']),
        },
      ],
    });
    await screen.findByText('Tomorrow');

    await userEvent.click(screen.getByRole('radio', { name: '4' }));
    const lift = screen.getByRole('button', { name: 'Move Speed' });
    lift.focus();
    await userEvent.keyboard(' {ArrowUp} ');
    await send();

    await expect
      .poll(() => submitted.mock.calls)
      .toEqual([[{ likely: 4, matters: ['Speed', 'Price'] }]]);
  });

  it('leads from the summary to the answer that is wrong', async () => {
    const { submitted, send } = mountForm();

    await fillInForm({ Rooms: 0 });
    await send();

    const summary = await screen.findByRole('alert');
    await expect.poll(() => document.activeElement).toBe(summary);
    await userEvent.click(
      screen.getByRole('button', { name: 'Rooms: Enter 1 or more' }),
    );
    expect(document.activeElement).toBe(screen.getByLabelText(/^Rooms/));
    expect(submitted).not.toHaveBeenCalled();
  });

  it('explains a mistake next to the field once somebody was there', async () => {
    mountForm();
    const title = await screen.findByLabelText('Title');

    await userEvent.click(title);
    await userEvent.tab();

    await expect.poll(() => describedAs(title)).toBe('Fill this in');
  });

  it('starts with what is known and keeps answers when a field is added', async () => {
    const { schema } = mountForm({ title: 'Harbour loft' });
    await fillInForm({ Rooms: 2 });

    schema.set(
      createFormSchema({ name: 'floor', label: 'Floor', type: 'number' }),
    );

    await screen.findByLabelText(/^Floor/);
    expect(screen.getByLabelText('Title')).toMatchObject({
      value: 'Harbour loft',
    });
    expect(screen.getByLabelText(/^Rooms/)).toMatchObject({ value: '2' });
  });

  it('shows what the backend found until the answer changes', async () => {
    const { problems, submitted, send } = mountForm({ title: 'Loft' });
    await send();
    await expect.poll(() => submitted.mock.calls.length).toBe(1);

    problems.set([serverProblem('title', 'This title is taken')]);
    await screen.findByRole('button', { name: 'Title: This title is taken' });

    await fillInForm({ Title: 'Harbour loft' });
    await send();
    await expect.poll(() => submitted.mock.calls.length).toBe(2);
  });

  it('asks for a table, and says in which line something is missing', async () => {
    const { schema, submitted, send } = mountForm();
    schema.set({
      fields: [
        {
          name: 'services',
          label: 'Services',
          type: 'rows',
          columns: [
            { name: 'work', label: 'Work', type: 'text', required: true },
            { name: 'distance', label: 'Distance', type: 'number' },
          ],
        },
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a line' }),
    );
    await fillInForm({ Distance: 84000 });
    await send();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Services: Something is missing in line 1',
      }),
    );
    expect(document.activeElement).toBe(
      screen.getByRole('group', { name: /^Services/ }),
    );
    expect(submitted).not.toHaveBeenCalled();

    await fillInForm({ Work: 'New brakes' });
    await send();

    await expect
      .poll(() => submitted.mock.calls)
      .toEqual([[{ services: ['New brakes | 84000'] }]]);
  });

  it('lets others draw the fields it does not know', async () => {
    const submitted = vi.fn();
    TestBed.createComponent(FormWithSwatches, {
      bindings: [outputBinding('submitted', submitted)],
    });

    await userEvent.click(await screen.findByRole('button', { name: 'Teal' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect
      .poll(() => submitted.mock.calls)
      .toEqual([[{ colour: 'teal' }]]);
  });

  it('gives the next visitor the same names', async () => {
    mountForm();
    const { name } = await findTitle();
    TestBed.resetTestingModule();

    mountForm();

    expect(name).not.toBe('');
    expect((await findTitle()).name).toBe(name);
  });

  function findTitle() {
    return screen.findByRole<HTMLInputElement>('textbox', { name: /Title/ });
  }

  function mountForm(value: FormValues = {}) {
    const schema = signal(createFormSchema());
    const problems = signal<readonly FieldProblem[]>([]);
    const submitted = vi.fn<(values: FormValues) => void>();
    TestBed.createComponent(SchemaForm, {
      bindings: [
        inputBinding('schema', schema),
        inputBinding('value', () => value),
        inputBinding('problems', problems),
        inputBinding('submitLabel', () => 'Save'),
        outputBinding('submitted', submitted),
      ],
    });
    const send = async () =>
      userEvent.click(await screen.findByRole('button', { name: 'Save' }));
    return { schema, problems, submitted, send };
  }

  function describedAs(control: HTMLElement) {
    const id = control.getAttribute('aria-describedby') ?? '';
    return document.getElementById(id)?.textContent?.trim();
  }
});

@Component({
  imports: [CustomField, SchemaForm],
  template: `
    <core-schema-form
      submitLabel="Save"
      [schema]="schema"
      (submitted)="submitted.emit($event)"
    >
      <ng-template coreCustomField let-answer="answer">
        <button type="button" (click)="answer('teal')">Teal</button>
      </ng-template>
    </core-schema-form>
  `,
})
class FormWithSwatches {
  protected readonly schema = {
    fields: [{ name: 'colour', label: 'Colour', type: 'custom' }],
  } as const;
  protected readonly submitted = output<FormValues>();
}
