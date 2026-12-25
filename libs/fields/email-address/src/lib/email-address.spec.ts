import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OnlyWithFilter as EmailAddressFilter } from '@marketplace/fields/shared';
import { likelyAddress } from './email-address';
import { EmailAddressDisplay } from './email-address-display/email-address-display';
import { EmailAddressCardLabel } from './email-address-card-label/email-address-card-label';
import { EmailAddressFormInput } from './email-address-form-input/email-address-form-input';
import { EmailAddressCardLabel as EmailAddressComparisonCell } from './email-address-card-label/email-address-card-label';
import { EmailAddressTableCell } from './email-address-table-cell/email-address-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { PlainSettings as EmailAddressSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'email-address',
  label: 'Email address',
  type: 'email-address',
};

const { show, edit } = drawField(attribute);

describe('fields/email-address', () => {
  it.each([
    ['shop@example.com', 'shop@example.com'],
    [' shop@Example.COM ', 'shop@example.com'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(EmailAddressDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['shop'],
    ['shop@example'],
    ['a b@example.com'],
    [''],
    [null],
    [['shop@example.com']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(EmailAddressDisplay, 'shop@example.com');
    await expect.poll(read).toBe('shop@example.com');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      EmailAddressCardLabel,
      'shop@example.com',
      'shop@example.com',
    ],
    [
      'table cell',
      EmailAddressTableCell,
      'shop@example.com',
      'shop@example.com',
    ],
    [
      'comparison cell',
      EmailAddressComparisonCell,
      'shop@example.com',
      'shop@example.com',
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

  it('finds a slip in an address that looks fine', async () => {
    const changed = edit(EmailAddressFormInput);

    await userEvent.type(await screen.findByRole('textbox'), 'ada@gmial.com');
    await userEvent.tab();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Did you mean ada@gmail.com?',
      }),
    );

    expect(changed).toHaveBeenLastCalledWith('ada@gmail.com');
  });

  it('leaves other addresses alone', async () => {
    expect(likelyAddress('ada@gmail.com')).toBeUndefined();
    expect(likelyAddress('ada@example.com')).toBeUndefined();
    expect(likelyAddress('ada@gmai.com')).toBe('ada@gmail.com');
  });

  it('says what is wrong after somebody left the field', async () => {
    const changed = edit(EmailAddressFormInput);
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, 'ada@');
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.tab();

    await screen.findByRole('alert');
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters out listings without one', async () => {
    const changed = edit(EmailAddressFilter);

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Only sellers with an email address',
      }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', {
        name: 'Only sellers with an email address',
      }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(EmailAddressSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'yes-no',
      onCard: true,
    });
  });
});
