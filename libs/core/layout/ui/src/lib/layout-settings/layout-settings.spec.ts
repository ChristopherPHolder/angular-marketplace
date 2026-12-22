import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import {
  defineOptions,
  listOf,
  oneOf,
  text,
  texts,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';
import { LayoutSettings } from './layout-settings';

const PLACE = defineOptions({
  row: wholeNumber({ standard: 1, min: 1, max: 9 }, 'Row'),
});
const DECLARATION = defineOptions({
  look: oneOf({ lines: 'Lines', cards: 'A card for each' }, 'Look'),
  columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
  dividers: yesNo(false, 'Lines between'),
  title: text('More', 'Title'),
  names: texts(['Low', 'High'], 'Names'),
  places: listOf(
    PLACE,
    'Places',
    { item: 'Widget {number}', add: 'Place another', remove: 'Remove one' },
    (places) => ({ row: places.length + 1 }),
  ),
});

describe(LayoutSettings, () => {
  it('shows what applies now, also where nobody chose anything', async () => {
    mountSettings({ columns: 3 });

    const columns = await screen.findByRole('slider', { name: 'Columns' });
    await expect.poll(() => columns).toHaveProperty('value', '3');
    expect(screen.getByLabelText('Look')).toHaveProperty('value', 'lines');
    expect(screen.getByLabelText('Title')).toHaveProperty('value', 'More');
  });

  it('changes one option and leaves the others and unknown ones alone', async () => {
    const { options } = mountSettings({ look: 'neon', since: 'version 2' });

    await userEvent.selectOptions(
      await screen.findByLabelText('Look'),
      'A card for each',
    );
    await userEvent.click(
      screen.getByRole('switch', { name: 'Lines between' }),
    );

    expect(options()).toEqual({
      look: 'cards',
      dividers: true,
      since: 'version 2',
    });
  });

  it('takes a number when the slider is let go, and a text when it is left', async () => {
    const { options } = mountSettings();
    const columns = await screen.findByRole('slider', { name: 'Columns' });

    fireEvent.change(columns, { target: { value: '4' } });
    await userEvent.clear(screen.getByLabelText('Title'));
    await userEvent.type(screen.getByLabelText('Title'), 'Similar');
    await userEvent.tab();

    expect(options()).toEqual({ columns: 4, title: 'Similar' });
  });

  it('takes one text from each line', async () => {
    const { options } = mountSettings();
    const names = await screen.findByLabelText('Names');
    await expect.poll(() => names).toHaveProperty('value', 'Low\nHigh');

    await userEvent.type(names, '\n\nExtreme');
    await userEvent.tab();

    expect(options()).toEqual({ names: ['Low', 'High', 'Extreme'] });
  });

  it('adds to a list, changes one of it and removes the last', async () => {
    const { options } = mountSettings({ places: [{ row: 5 }] });
    const add = await screen.findByRole('button', { name: 'Place another' });

    await userEvent.click(add);
    expect(options()).toEqual({ places: [{ row: 5 }, { row: 2 }] });

    const second = await screen.findByRole('group', { name: 'Widget 2' });
    fireEvent.change(within(second).getByRole('slider', { name: 'Row' }), {
      target: { value: '7' },
    });
    expect(options()).toEqual({ places: [{ row: 5 }, { row: 7 }] });

    await userEvent.click(screen.getByRole('button', { name: 'Remove one' }));
    expect(options()).toEqual({ places: [{ row: 5 }] });
  });
});

function mountSettings(chosen: Options = {}) {
  const options = signal(chosen);
  TestBed.createComponent(LayoutSettings, {
    bindings: [
      inputBinding('declaration', () => DECLARATION),
      inputBinding('options', options),
      outputBinding('optionsChange', (changed: Options) =>
        options.set(changed),
      ),
    ],
  });
  return { options };
}
