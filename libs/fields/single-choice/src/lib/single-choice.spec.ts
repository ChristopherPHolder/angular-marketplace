import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { ChoicesFilter as SingleChoiceFilter } from '@marketplace/fields/shared';
import { SingleChoiceDisplay } from './single-choice-display/single-choice-display';
import { SingleChoiceFormInput } from './single-choice-form-input/single-choice-form-input';
import { drawField } from '@marketplace/fields/testing';
import { SingleChoiceDisplay as SingleChoiceCardLabel } from './single-choice-display/single-choice-display';
import { SingleChoiceDisplay as SingleChoiceComparisonCell } from './single-choice-display/single-choice-display';
import { SingleChoiceDisplay as SingleChoiceTableCell } from './single-choice-display/single-choice-display';
import { PlainSettings as SingleChoiceSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'single-choice',
  label: 'Single choice',
  type: 'single-choice',
};

const { show, edit } = drawField(attribute);

describe('fields/single-choice', () => {
  it.each([
    ['Heat pump', 'Heat pump'],
    [42, '42'],
    ['  Gas ', 'Gas'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(SingleChoiceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], ['  '], [null], [{ label: 'Gas' }], [['Gas']]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(SingleChoiceDisplay, 'Heat pump');
      await expect.poll(read).toBe('Heat pump');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', SingleChoiceCardLabel, 'Gas', 'Gas'],
    ['table cell', SingleChoiceTableCell, 'Gas', 'Gas'],
    ['comparison cell', SingleChoiceComparisonCell, 'Gas', 'Gas'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('writes a choice in the words of the market', async () => {
    useMarket({ texts: { 'Heat pump': 'Wärmepumpe' } });
    const { read } = show(SingleChoiceDisplay, 'Heat pump');

    await expect.poll(read).toBe('Wärmepumpe');
  });

  it('shows a few choices at once', async () => {
    const changed = edit(SingleChoiceFormInput, undefined, {
      options: ['Gas', 'Wood'],
    });

    await userEvent.click(await screen.findByRole('radio', { name: 'Wood' }));

    expect(changed).toHaveBeenLastCalledWith('Wood');
  });

  it('puts many choices in a list, along with one the market took away', async () => {
    const changed = edit(SingleChoiceFormInput, 'Coal', {
      options: ['Gas', 'Wood', 'Oil', 'Heat pump', 'District', 'Solar'],
    });
    const list = await screen.findByRole<HTMLSelectElement>('combobox');
    await expect.poll(() => list.value).toBe('Coal');

    await userEvent.selectOptions(list, 'Solar');

    expect(changed).toHaveBeenLastCalledWith('Solar');
  });

  it('keeps a long list of filters short until somebody asks', async () => {
    edit(SingleChoiceFilter, ['Solar'], {
      options: [
        'Gas',
        'Wood',
        'Oil',
        'Pellets',
        'Coal',
        'Heat pump',
        'District',
        'Solar',
      ],
    });
    await expect.poll(() => screen.queryAllByRole('checkbox').length).toBe(7);
    screen.getByLabelText('Solar');

    await userEvent.click(screen.getByRole('button', { name: 'Show 1 more' }));

    await screen.findByLabelText('District');
  });

  it('filters by some of the options', async () => {
    const changed = edit(SingleChoiceFilter, undefined, {
      options: ['Gas', 'Heat pump', 'Wood'],
    });

    await userEvent.click(await screen.findByLabelText('Gas'));
    await userEvent.click(screen.getByLabelText('Wood'));
    expect(changed).toHaveBeenLastCalledWith(['Gas', 'Wood']);

    await userEvent.click(screen.getByLabelText('Gas'));
    expect(changed).toHaveBeenLastCalledWith(['Wood']);
  });

  it('lets the market write the list', async () => {
    const changed = edit(SingleChoiceSettings, undefined, { options: ['Gas'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Choices' }),
      'Wood{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['Gas', 'Wood'] }),
    );
  });
});
