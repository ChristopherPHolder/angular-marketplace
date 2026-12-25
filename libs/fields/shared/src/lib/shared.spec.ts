import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { drawField } from '@marketplace/fields/testing';
import { ChoicesFilter } from './choices-filter/choices-filter';
import { countryOptions, readCountryCode } from './countries';
import { OnlyWithFilter } from './only-with-filter/only-with-filter';
import { PlainSettings } from './plain-settings/plain-settings';
import {
  aboveZero,
  readChosenOrFlag,
  readRange,
  readUrl,
  textIn,
} from './read';

const { edit } = drawField({ name: 'extra', label: 'Extra', type: 'extra' });

describe('fields/shared', () => {
  it.each([
    [textIn, '  oak ', 'oak'],
    [textIn, '  ', undefined],
    [textIn, 42, undefined],
    [aboveZero, 0, undefined],
    [aboveZero, 12, 12],
    [readUrl, 'https://example.com/a.pdf', 'https://example.com/a.pdf'],
    [readUrl, '/files/a.pdf', '/files/a.pdf'],
    [readUrl, '//example.com/a.pdf', undefined],
    [readUrl, 'javascript:alert(1)', undefined],
    [readChosenOrFlag, true, true],
    [readChosenOrFlag, ['oak', 3], ['oak']],
    [readChosenOrFlag, 'oak', []],
    [readRange, { min: 1, max: 'much' }, { min: 1, max: undefined }],
    [readRange, null, { min: undefined, max: undefined }],
  ])(
    'takes from sources and addresses only what makes sense',
    (read, value, expected) => {
      expect(read(value)).toEqual(expected);
    },
  );

  it('knows countries by their code, and names them in every language', () => {
    expect(readCountryCode(' at ')).toBe('AT');
    expect(readCountryCode('Austria')).toBeUndefined();
    expect(countryOptions('de', ['AT', 'BE', 'XX'])).toEqual([
      { value: 'BE', label: 'Belgien' },
      { value: 'AT', label: 'Österreich' },
    ]);
  });

  it.each([
    ['date', 'range'],
    ['video', 'yes-no'],
    ['colour', 'list'],
  ])('filters a %s by a %s', async (type, filter) => {
    const changed = edit(PlainSettings, undefined, { type });

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ filter }),
    );
  });

  it('asks only whether there is one, by the name of the attribute', async () => {
    const changed = edit(OnlyWithFilter, undefined, { label: 'Service plan' });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with Service plan' }),
    );

    expect(changed).toHaveBeenLastCalledWith(true);
  });

  it('takes a word back out of a filter', async () => {
    const changed = edit(ChoicesFilter, ['Oak'], { options: ['Oak', 'Ash'] });

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Ash' }));
    expect(changed).toHaveBeenLastCalledWith(['Oak', 'Ash']);

    await userEvent.click(screen.getByRole('checkbox', { name: 'Oak' }));
    await userEvent.click(screen.getByRole('checkbox', { name: 'Ash' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });
});
