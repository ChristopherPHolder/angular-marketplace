import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { parseCoordinates } from './place';
import { PlaceDisplay } from './place-display/place-display';
import { PlaceCardLabel } from './place-card-label/place-card-label';
import { PlaceFilter } from './place-filter/place-filter';
import { PlaceFormInput } from './place-form-input/place-form-input';
import { PlaceComparisonCell } from './place-comparison-cell/place-comparison-cell';
import { PlaceTableCell } from './place-table-cell/place-table-cell';
import { PlaceSettings } from './place-settings/place-settings';

const attribute: AttributeDefinition = {
  name: 'place',
  label: 'Place',
  type: 'place',
};

describe('fields/place', () => {
  it.each([
    ['Graz', 'Graz'],
    [
      { name: 'Graz', region: 'Styria', country: 'AT' },
      'Graz, Styria, Austria',
    ],
    [{ name: 'Graz', country: 'Austria' }, 'Graz'],
    [
      { latitude: 48.20821, longitude: 16.3738 },
      '48.2082° N, 16.3738° EShow on a map',
    ],
    [{ latitude: -33.8568, longitude: -70 }, '33.8568° S, 70° WShow on a map'],
    [{ name: 'Graz', latitude: 47.07, longitude: 15.44 }, 'GrazShow on a map'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PlaceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [''],
    [{ region: 'Styria' }],
    [8010],
    [null],
    [[]],
    [{ latitude: 91, longitude: 0 }],
    [{ latitude: '48', longitude: '16' }],
    [{ latitude: 48 }],
    [[48, 16]],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(PlaceDisplay, 'Graz');
    await expect.poll(read).toBe('Graz');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', PlaceCardLabel, { name: 'Graz', country: 'AT' }, 'Graz'],
    ['table cell', PlaceTableCell, { name: 'Graz', country: 'AT' }, 'Graz'],
    [
      'comparison cell',
      PlaceComparisonCell,
      { name: 'Graz', country: 'AT' },
      'Graz, Austria',
    ],
    [
      'card label',
      PlaceCardLabel,
      { latitude: 48.2082, longitude: 16.3738 },
      'On the map',
    ],
    ['table cell', PlaceTableCell, { latitude: 0, longitude: 0 }, '0° N, 0° E'],
    [
      'comparison cell',
      PlaceComparisonCell,
      { latitude: 48.2082, longitude: 16.3738 },
      '48.2082° N, 16.3738° E',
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

  it('reads degrees with minutes and seconds', async () => {
    expect(parseCoordinates('33°30\'0"S 70°15\'0"W')).toEqual({
      latitude: -33.5,
      longitude: -70.25,
    });
    expect(parseCoordinates('48.2 N')).toBeUndefined();
    expect(parseCoordinates('91, 16')).toBeUndefined();
  });

  it('filters by some of the options', async () => {
    const changed = edit(PlaceFilter, undefined, {
      options: ['Graz', 'Linz', 'Vienna'],
    });

    await userEvent.click(await screen.findByLabelText('Graz'));
    await userEvent.click(screen.getByLabelText('Linz'));
    expect(changed).toHaveBeenLastCalledWith(['Graz', 'Linz']);

    await userEvent.click(screen.getByLabelText('Graz'));
    expect(changed).toHaveBeenLastCalledWith(['Linz']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(PlaceFilter);

    await userEvent.type(await screen.findByRole('searchbox'), ' Graz {Enter}');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Graz']);
  });

  it('filters out listings without one', async () => {
    const changed = edit(PlaceFilter, undefined, { settings: { exact: true } });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Only with a place on the map',
      }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a place on the map' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('needs a town, and takes what else there is to say', async () => {
    const changed = edit(PlaceFormInput);

    await userEvent.type(await screen.findByLabelText('Region'), 'Styria');
    expect(changed).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(screen.getByLabelText('Town'), 'Bad Aussee');
    await userEvent.selectOptions(screen.getByLabelText('Country'), 'AT');

    expect(changed).toHaveBeenLastCalledWith({
      name: 'Bad Aussee',
      region: 'Styria',
      country: 'AT',
    });
  });

  it('takes what people copy from a map', async () => {
    const changed = edit(PlaceFormInput, undefined, {
      settings: { exact: true },
    });
    const field = await screen.findByRole<HTMLInputElement>('textbox');

    await userEvent.click(field);
    await userEvent.paste('48.2082° N, 16.3738° E');

    expect(changed).toHaveBeenLastCalledWith({
      latitude: 48.2082,
      longitude: 16.3738,
    });
    expect(field.value).toBe('48.2082° N, 16.3738° E');
  });

  it('finds out where somebody is', async () => {
    vi.stubGlobal('navigator', {
      ...navigator,
      geolocation: {
        getCurrentPosition: (found: (position: unknown) => void) =>
          found({ coords: { latitude: 48.20821234, longitude: -16.3738 } }),
      },
    });
    const changed = edit(PlaceFormInput, undefined, {
      settings: { exact: true },
    });

    fireEvent.click(
      await screen.findByRole('button', { name: 'Use where I am' }),
    );

    expect(changed).toHaveBeenLastCalledWith({
      latitude: 48.2082,
      longitude: -16.3738,
    });
    vi.unstubAllGlobals();
  });

  it('lets the market ask for a spot, and changes the filter along', async () => {
    const changed = edit(PlaceSettings, undefined, { filter: 'list' });

    await userEvent.click(
      await screen.findByLabelText('Ask for a spot on the map'),
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { exact: true } },
      filter: 'yes-no',
    });
  });

  it('lets the market list the places people look in', async () => {
    const changed = edit(PlaceSettings);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'Graz,Linz{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Graz', 'Linz'],
    });
  });

  function show(
    component: Type<unknown>,
    start: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const { nativeElement } = TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
      ],
    });
    const element = nativeElement as HTMLElement;
    return {
      value,
      read: () => element.textContent.replace(/\s+/g, ' ').trim(),
    };
  }

  /** Hands every change back in, as a form does. */
  function edit(
    component: Type<unknown>,
    start?: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const changed = vi.fn();
    TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        outputBinding('valueChange', (next) => {
          value.set(next);
          changed(next);
        }),
      ],
    });
    return changed;
  }
});
