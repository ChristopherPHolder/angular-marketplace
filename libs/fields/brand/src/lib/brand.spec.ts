import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { BrandDisplay } from './brand-display/brand-display';
import { BrandCardLabel } from './brand-card-label/brand-card-label';
import { BrandFilter } from './brand-filter/brand-filter';
import { BrandFormInput } from './brand-form-input/brand-form-input';
import { BrandComparisonCell } from './brand-comparison-cell/brand-comparison-cell';
import { BrandTableCell } from './brand-table-cell/brand-table-cell';
import { BrandSettings } from './brand-settings/brand-settings';

const attribute: AttributeDefinition = {
  name: 'brand',
  label: 'Brand',
  type: 'brand',
};

describe('fields/brand', () => {
  it.each([
    ['Nordlicht', 'Nordlicht'],
    [{ name: 'Lindgrün' }, 'Lindgrün'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(BrandDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [{ logo: '/logo.svg' }], [12], [null], [['Nordlicht']]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(BrandDisplay, 'Nordlicht');
      await expect.poll(read).toBe('Nordlicht');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      BrandCardLabel,
      { name: 'Nordlicht', logo: '/logo.svg' },
      'Nordlicht',
    ],
    ['table cell', BrandTableCell, 'Nordlicht', 'Nordlicht'],
    ['comparison cell', BrandComparisonCell, 'Nordlicht', 'Nordlicht'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('shows a logo with the name for people who cannot see it', async () => {
    show(BrandDisplay, { name: 'Nordlicht', logo: '/logo.svg' });

    await screen.findByRole('img', { name: 'Nordlicht' });
  });

  it('writes a brand the way the market does', async () => {
    const changed = edit(BrandFormInput, undefined, { options: ['Nordlicht'] });

    await userEvent.type(await screen.findByRole('combobox'), 'nordlicht');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith({ name: 'Nordlicht' });
  });

  it('finds a brand by typing, without the mouse', async () => {
    const changed = edit(BrandFilter, undefined, {
      options: ['Nordlicht', 'Lindgrün', 'Kettenwerk'],
    });

    await userEvent.type(
      await screen.findByLabelText('Find a brand'),
      'lindgrun',
    );
    await expect.poll(() => screen.queryAllByRole('checkbox').length).toBe(1);
    await userEvent.keyboard('{Enter}');

    expect(changed).toHaveBeenLastCalledWith(['Lindgrün']);
    await expect.poll(() => screen.queryAllByRole('checkbox').length).toBe(3);
  });

  it('takes a pasted list of brands', async () => {
    const changed = edit(BrandSettings);

    await userEvent.click(await screen.findByRole('textbox'));
    await userEvent.paste('Nordlicht\nLindgrün');

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Nordlicht', 'Lindgrün'],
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
