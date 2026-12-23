import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { LinkDisplay } from './link-display/link-display';
import { LinkCardLabel } from './link-card-label/link-card-label';
import { LinkFilter } from './link-filter/link-filter';
import { LinkFormInput } from './link-form-input/link-form-input';
import { LinkComparisonCell } from './link-comparison-cell/link-comparison-cell';
import { LinkTableCell } from './link-table-cell/link-table-cell';
import { LinkSettings } from './link-settings/link-settings';

const attribute: AttributeDefinition = {
  name: 'link',
  label: 'Link',
  type: 'link',
};

describe('fields/link', () => {
  it.each([
    ['https://www.example.com/shop?a=1', 'example.com'],
    [{ url: 'example.com', label: 'Manual' }, 'Manual'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(LinkDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['javascript:alert(1)'],
    ['shop'],
    [''],
    [{ label: 'Manual' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(
      LinkDisplay,
      'https://www.example.com/shop?a=1',
    );
    await expect.poll(read).toBe('example.com');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', LinkCardLabel, 'https://example.com', 'example.com'],
    [
      'table cell',
      LinkTableCell,
      { url: 'https://example.com', label: 'Manual' },
      'Manual',
    ],
    [
      'comparison cell',
      LinkComparisonCell,
      'https://example.com',
      'example.com',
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

  it('opens in a new tab, and says so', async () => {
    show(LinkDisplay, 'example.com/manual');

    const link = await screen.findByRole<HTMLAnchorElement>('link', {
      name: /opens in a new tab/,
    });
    expect(link.href).toBe('https://example.com/manual');
    expect(link.target).toBe('_blank');
  });

  it('adds what people leave out of an address', async () => {
    const changed = edit(LinkFormInput);
    const field = await screen.findByRole<HTMLInputElement>('textbox');

    await userEvent.type(field, 'example.com');

    expect(changed).toHaveBeenLastCalledWith({ url: 'https://example.com/' });
    expect(field.value).toBe('example.com');
  });

  it('filters out listings without one', async () => {
    const changed = edit(LinkFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a link' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a link' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(LinkSettings);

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
