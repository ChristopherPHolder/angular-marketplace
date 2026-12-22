import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormValues } from '@marketplace/core/forms/util';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SchemaForm } from '../schema-form/schema-form';
import { GroupControl } from './group-control';

interface Trip extends FormValues {
  readonly passengers: readonly { readonly name: string }[];
}

describe(GroupControl, () => {
  it('asks the same questions for each', async () => {
    const { readSubmitted } = mountTrip();

    await userEvent.type(await findName(1), 'Ida');
    await userEvent.click(
      screen.getByRole('button', { name: 'Add a passenger' }),
    );
    await expect.poll(() => document.activeElement).toBe(await findName(2));
    await userEvent.type(await findName(2), 'Tom');
    await send();

    await expect.poll(readSubmitted).toEqual(['Ida', 'Tom']);
  });

  it('leads from the summary to the one that is wrong', async () => {
    mountTrip({ passengers: [{ name: 'Ida' }, {}] });
    await findName(2);

    await send();
    await userEvent.click(
      await screen.findByRole('button', {
        name: /Passenger 2,\s+Name:\s+Fill this in/,
      }),
    );

    expect(document.activeElement).toBe(await findName(2));
  });

  it('puts them in another order with the keyboard', async () => {
    const { readSubmitted } = mountTrip({
      passengers: [{ name: 'Ida' }, { name: 'Tom' }],
    });

    const handle = await screen.findByRole('button', {
      name: 'Move Passenger 2',
    });
    handle.focus();
    await userEvent.keyboard(' {ArrowUp} ');
    await expect
      .poll(async () => await findName(1))
      .toHaveProperty('value', 'Tom');
    await send();

    await expect.poll(readSubmitted).toEqual(['Tom', 'Ida']);
  });

  it('removes one, but never the last it needs', async () => {
    mountTrip({ passengers: [{ name: 'Ida' }, { name: 'Tom' }] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Passenger 1' }),
    );

    await expect
      .poll(async () => await findName(1))
      .toHaveProperty('value', 'Tom');
    expect(screen.queryByRole('button', { name: /^Remove/ })).toBeNull();
    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByRole('button', { name: 'Add a passenger' }));
  });

  const findName = async (passenger: number) =>
    within(
      await screen.findByRole('group', { name: `Passenger ${passenger}` }),
    ).getByLabelText('Name');
  const send = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Save' }));

  function mountTrip(value: FormValues = {}) {
    const submitted = vi.fn<(answers: Trip) => void>();
    const schema = {
      fields: [
        {
          name: 'passengers',
          label: 'Passengers',
          type: 'group',
          required: true,
          least: 1,
          title: 'Passenger {number}',
          addLabel: 'Add a passenger',
          fields: [
            { name: 'name', label: 'Name', type: 'text', required: true },
          ],
        },
      ],
    } as const;
    TestBed.createComponent(SchemaForm, {
      bindings: [
        inputBinding('schema', () => schema),
        inputBinding('value', () => value),
        inputBinding('submitLabel', () => 'Save'),
        outputBinding('submitted', submitted),
      ],
    });
    return {
      readSubmitted: () =>
        submitted.mock.lastCall?.[0].passengers.map(({ name }) => name),
    };
  }
});
