import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { parseCoordinates } from './coordinates';
import { CoordinatesDisplay } from './coordinates-display/coordinates-display';
import { CoordinatesCardLabel } from './coordinates-card-label/coordinates-card-label';
import { CoordinatesFilter } from './coordinates-filter/coordinates-filter';
import { CoordinatesFormInput } from './coordinates-form-input/coordinates-form-input';
import { CoordinatesComparisonCell } from './coordinates-comparison-cell/coordinates-comparison-cell';
import { CoordinatesTableCell } from './coordinates-table-cell/coordinates-table-cell';
import { CoordinatesSettings } from './coordinates-settings/coordinates-settings';

const attribute: AttributeDefinition = {
  name: 'coordinates',
  label: 'Coordinates',
  type: 'coordinates',
};

describe('fields/coordinates', () => {
  it.each([
    [
      { latitude: 48.20821, longitude: 16.3738 },
      '48.2082° N, 16.3738° EShow on a map',
    ],
    [{ latitude: -33.8568, longitude: -70 }, '33.8568° S, 70° WShow on a map'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(CoordinatesDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [{ latitude: 91, longitude: 0 }],
    [{ latitude: '48', longitude: '16' }],
    [{ latitude: 48 }],
    [[48, 16]],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(CoordinatesDisplay, {
      latitude: 48.20821,
      longitude: 16.3738,
    });
    await expect.poll(read).toBe('48.2082° N, 16.3738° EShow on a map');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      CoordinatesCardLabel,
      { latitude: 48.2082, longitude: 16.3738 },
      'On the map',
    ],
    [
      'table cell',
      CoordinatesTableCell,
      { latitude: 0, longitude: 0 },
      '0° N, 0° E',
    ],
    [
      'comparison cell',
      CoordinatesComparisonCell,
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

  it('filters out listings without one', async () => {
    const changed = edit(CoordinatesFilter);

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

  it('takes what people copy from a map', async () => {
    const changed = edit(CoordinatesFormInput);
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
    const changed = edit(CoordinatesFormInput);

    fireEvent.click(
      await screen.findByRole('button', { name: 'Use where I am' }),
    );

    expect(changed).toHaveBeenLastCalledWith({
      latitude: 48.2082,
      longitude: -16.3738,
    });
    vi.unstubAllGlobals();
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(CoordinatesSettings);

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
