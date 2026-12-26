import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { CountryDisplay } from './country-display/country-display';
import { CountryCardLabel } from './country-card-label/country-card-label';
import { CountryFilter } from './country-filter/country-filter';
import { CountryFormInput } from './country-form-input/country-form-input';
import { CountryComparisonCell } from './country-comparison-cell/country-comparison-cell';
import { CountrySettings } from './country-settings/country-settings';
import { drawField } from '@marketplace/fields/testing';
import { CountryComparisonCell as CountryTableCell } from './country-comparison-cell/country-comparison-cell';

const attribute: AttributeDefinition = {
  name: 'country',
  label: 'Country',
  type: 'country',
};

const { show, edit } = drawField(attribute);

describe('fields/country', () => {
  it.each([
    ['AT', '🇦🇹 Austria'],
    ['pt', '🇵🇹 Portugal'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(CountryDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['XX'], ['Austria'], [''], [43], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(CountryDisplay, 'AT');
      await expect.poll(read).toBe('🇦🇹 Austria');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', CountryCardLabel, 'AT', '🇦🇹AT'],
    ['table cell', CountryTableCell, 'AT', 'Austria'],
    ['comparison cell', CountryComparisonCell, 'PT', 'Portugal'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('names countries in the language of the market', async () => {
    useMarket({ language: 'de' });
    const { read } = show(CountryTableCell, 'AT');

    await expect.poll(read).toBe('Österreich');
  });

  it('offers sellers only the countries of the market', async () => {
    const changed = edit(CountryFormInput, undefined, {
      options: ['DE', 'AT'],
    });

    await userEvent.click(await screen.findByRole('combobox'));
    await expect
      .poll(() =>
        screen.queryAllByRole('option').map((one) => one.textContent.trim()),
      )
      .toEqual(['Austria', 'Germany']);
    await userEvent.click(screen.getByRole('option', { name: 'Germany' }));

    expect(changed).toHaveBeenLastCalledWith('DE');
  });

  it('finds countries while people type', async () => {
    const changed = edit(CountryFilter);
    const field = await screen.findByRole<HTMLInputElement>('combobox');

    await userEvent.type(field, 'austri{Enter}');
    expect(changed).toHaveBeenLastCalledWith(['AT']);
    expect(field.value).toBe('');

    await userEvent.type(field, 'portu{Enter}');
    expect(changed).toHaveBeenLastCalledWith(['AT', 'PT']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Austria' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['PT']);
  });

  it('lets the market offer only some countries', async () => {
    const changed = edit(CountrySettings);

    await userEvent.type(await screen.findByRole('combobox'), 'austri{Enter}');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, options: ['AT'] });
  });
});
