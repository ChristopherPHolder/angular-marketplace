import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ChoicesFilter as CompositionFilter } from '@marketplace/fields/shared';
import { CompositionDisplay } from './composition-display/composition-display';
import { CompositionCardLabel } from './composition-card-label/composition-card-label';
import { CompositionFormInput } from './composition-form-input/composition-form-input';
import { CompositionComparisonCell } from './composition-comparison-cell/composition-comparison-cell';
import { CompositionTableCell } from './composition-table-cell/composition-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { PlainSettings as CompositionSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'composition',
  label: 'Composition',
  type: 'composition',
};

const { show, edit } = drawField(attribute);

describe('fields/composition', () => {
  it.each([
    [
      [
        { name: 'Polyester', share: 20 },
        { name: 'Cotton', share: 80 },
      ],
      '80% Cotton 20% Polyester',
    ],
    [[{ name: 'Wool', share: 100 }, { share: 10 }, 'Silk'], '100% Wool'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(CompositionDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['Cotton'],
    [[]],
    [[{ name: 'Cotton', share: '80' }]],
    [[{ name: 'Cotton', share: 180 }]],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(CompositionDisplay, [
      { name: 'Polyester', share: 20 },
      { name: 'Cotton', share: 80 },
    ]);
    await expect.poll(read).toBe('80% Cotton 20% Polyester');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      CompositionCardLabel,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'table cell',
      CompositionTableCell,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'comparison cell',
      CompositionComparisonCell,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton, 20% Linen',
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

  it('filters by what is in it', async () => {
    const changed = edit(CompositionFilter, undefined, {
      options: ['Cotton', 'Linen', 'Wool'],
    });

    await userEvent.click(await screen.findByLabelText('Linen'));
    await userEvent.click(screen.getByLabelText('Wool'));

    expect(changed).toHaveBeenLastCalledWith(['Linen', 'Wool']);
  });

  it('gives the next one what is missing', async () => {
    const changed = edit(CompositionFormInput, [{ name: 'Cotton', share: 80 }]);
    await screen.findByText('20% are missing');

    await userEvent.click(screen.getByRole('button', { name: 'Add one' }));
    const row = within(
      await screen.findByRole('group', { name: 'Something new' }),
    );
    await userEvent.type(row.getByLabelText('What it is'), 'Linen');

    expect(changed).toHaveBeenLastCalledWith([
      { name: 'Cotton', share: 80 },
      { name: 'Linen', share: 20 },
    ]);
    await expect.poll(() => screen.queryByText(/missing/)).toBeNull();
  });

  it('says when it adds up to too much', async () => {
    edit(CompositionFormInput, [
      { name: 'Cotton', share: 80 },
      { name: 'Linen', share: 30.5 },
    ]);

    await screen.findByText('This is 10.5% too much');
  });

  it('lets the market say what things are made of', async () => {
    const changed = edit(CompositionSettings);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'Cotton,Linen{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Cotton', 'Linen'],
    });
  });
});
