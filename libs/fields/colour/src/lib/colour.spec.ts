import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { codeOf } from './colour';
import { ColourDisplay } from './colour-display/colour-display';
import { ColourCardLabel } from './colour-card-label/colour-card-label';
import { ColourFilter } from './colour-filter/colour-filter';
import { ColourFormInput } from './colour-form-input/colour-form-input';
import { ColourComparisonCell } from './colour-comparison-cell/colour-comparison-cell';
import { ColourTableCell } from './colour-table-cell/colour-table-cell';
import { ColourSettings } from './colour-settings/colour-settings';

const attribute: AttributeDefinition = {
  name: 'colour',
  label: 'Colour',
  type: 'colour',
};

describe('fields/colour', () => {
  it.each([
    ['Navy', 'Navy'],
    [['Black', 'Gold'], 'Black Gold'],
    ['#0af', '#0af'],
    ['Midnight dream', 'Midnight dream'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(ColourDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [[]], [12], [null], [{ name: 'Navy' }]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(ColourDisplay, 'Navy');
      await expect.poll(read).toBe('Navy');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['table cell', ColourTableCell, ['Black', 'Gold', 'Red'], 'Black +2'],
    ['comparison cell', ColourComparisonCell, 'Navy', 'Navy'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('paints names and codes, and nothing it does not know', async () => {
    expect(codeOf('navy')).toBe('#1c2b52');
    expect(codeOf('#0AF')).toBe('#00aaff');
    expect(codeOf('Midnight dream')).toBeUndefined();
  });

  it('names every dot on a card', async () => {
    show(ColourCardLabel, ['Navy', 'Gold']);

    await screen.findByRole('img', { name: 'Navy' });
    screen.getByRole('img', { name: 'Gold' });
  });

  it('adds colours by their name and takes them away again', async () => {
    const changed = edit(ColourFormInput, ['Black']);

    await userEvent.click(await screen.findByRole('radio', { name: 'Gold' }));
    expect(changed).toHaveBeenLastCalledWith(['Black', 'Gold']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Black' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['Gold']);
  });

  it('filters by the name of a colour, not by its code', async () => {
    const changed = edit(ColourFilter);

    await userEvent.click(await screen.findByLabelText('Navy'));
    await userEvent.click(screen.getByLabelText('Red'));

    expect(changed).toHaveBeenLastCalledWith(['Navy', 'Red']);
  });

  it('lets the market sell only some colours', async () => {
    const changed = edit(ColourSettings, undefined, { options: ['Black'] });

    await userEvent.click(await screen.findByLabelText('White'));

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['Black', 'White'] }),
    );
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
