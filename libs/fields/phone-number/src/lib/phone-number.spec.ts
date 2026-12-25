import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OnlyWithFilter as PhoneNumberFilter } from '@marketplace/fields/shared';
import { PhoneNumberDisplay } from './phone-number-display/phone-number-display';
import { PhoneNumberCardLabel } from './phone-number-card-label/phone-number-card-label';
import { PhoneNumberFormInput } from './phone-number-form-input/phone-number-form-input';
import { PhoneNumberTableCell } from './phone-number-table-cell/phone-number-table-cell';
import { PhoneNumberSettings } from './phone-number-settings/phone-number-settings';
import { drawField } from '@marketplace/fields/testing';
import { PhoneNumberCardLabel as PhoneNumberComparisonCell } from './phone-number-card-label/phone-number-card-label';

const attribute: AttributeDefinition = {
  name: 'phone-number',
  label: 'Phone number',
  type: 'phone-number',
};

const { show, edit } = drawField(attribute);

describe('fields/phone-number', () => {
  it.each([
    ['+436601234567', '+43 660 123 4567'],
    ['0044 20 7946 0000', '+44 207 946 0000'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PhoneNumberDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['0660 1234567'], ['+43 12'], ['call me'], [436601234567], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(PhoneNumberDisplay, '+436601234567');
      await expect.poll(read).toBe('+43 660 123 4567');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', PhoneNumberCardLabel, '+436601234567', '+43 660 123 4567'],
    ['table cell', PhoneNumberTableCell, '+436601234567', '+43 660 123 4567'],
    [
      'comparison cell',
      PhoneNumberComparisonCell,
      '+15550100200',
      '+1 555 010 0200',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('calls the number when somebody presses it', async () => {
    show(PhoneNumberDisplay, '+43 660 1234567');

    const link = await screen.findByRole<HTMLAnchorElement>('link');
    await expect.poll(() => link.href).toBe('tel:+436601234567');
  });

  it('takes a number the way people know it, and stores it for the whole world', async () => {
    const changed = edit(PhoneNumberFormInput, undefined, {
      options: ['AT', 'DE'],
    });
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, '0660');
    expect(changed).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(field, ' 1234567');

    expect(changed).toHaveBeenLastCalledWith('+436601234567');
  });

  it('filters out listings without one', async () => {
    const changed = edit(PhoneNumberFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only sellers you can call' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only sellers you can call' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('starts with the country most sellers are in', async () => {
    const changed = edit(PhoneNumberSettings);

    await screen.findByRole('option', { name: 'Portugal' });
    await userEvent.selectOptions(
      screen.getByLabelText('Country to start with'),
      'PT',
    );

    expect(changed.mock.lastCall?.[0].options.slice(0, 2)).toEqual([
      'PT',
      'AT',
    ]);
  });
});
