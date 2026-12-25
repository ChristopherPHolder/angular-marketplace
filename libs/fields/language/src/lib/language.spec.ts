import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { LanguageDisplay } from './language-display/language-display';
import { LanguageCardLabel } from './language-card-label/language-card-label';
import { LanguageFilter } from './language-filter/language-filter';
import { LanguageFormInput } from './language-form-input/language-form-input';
import { LanguageComparisonCell } from './language-comparison-cell/language-comparison-cell';
import { LanguageSettings } from './language-settings/language-settings';
import { drawField } from '@marketplace/fields/testing';
import { LanguageComparisonCell as LanguageTableCell } from './language-comparison-cell/language-comparison-cell';

const attribute: AttributeDefinition = {
  name: 'language',
  label: 'Language',
  type: 'language',
};

const { show, edit } = drawField(attribute);

describe('fields/language', () => {
  it.each([
    ['de', 'German'],
    [['de', 'pt-br'], 'GermanBrazilian Portuguese'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(LanguageDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], ['German'], [49], [[]], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(LanguageDisplay, 'de');
      await expect.poll(read).toBe('German');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', LanguageCardLabel, ['de', 'en'], 'DE, EN'],
    [
      'table cell',
      LanguageTableCell,
      ['de', 'en', 'it'],
      'German, English, and Italian',
    ],
    ['comparison cell', LanguageComparisonCell, 'cs', 'Czech'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('adds languages one after the other', async () => {
    const changed = edit(LanguageFormInput, ['de']);
    const field = await screen.findByRole('combobox');

    await userEvent.type(field, 'ital{Enter}');
    expect(changed).toHaveBeenLastCalledWith(['de', 'it']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove German' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['it']);
  });

  it('filters by some of the options', async () => {
    const changed = edit(LanguageFilter, undefined, {
      options: ['de', 'en', 'it'],
    });

    await userEvent.click(await screen.findByLabelText('German'));
    await userEvent.click(screen.getByLabelText('Italian'));
    expect(changed).toHaveBeenLastCalledWith(['de', 'it']);

    await userEvent.click(screen.getByLabelText('German'));
    expect(changed).toHaveBeenLastCalledWith(['it']);
  });

  it('lets the market choose which languages matter', async () => {
    const changed = edit(LanguageSettings);

    await userEvent.click(await screen.findByLabelText('German'));
    await userEvent.click(screen.getByLabelText('Czech'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['de', 'cs'],
    });
  });
});
