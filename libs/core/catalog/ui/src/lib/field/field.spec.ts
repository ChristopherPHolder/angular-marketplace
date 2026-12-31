import {
  Component,
  Type,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FieldRegistryFake,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FieldSurface } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Field } from './field';

describe(Field, () => {
  it('writes the value as text until its own component is there', async () => {
    const { read, load } = mountField({ amount: 1200, currency: 'EUR' });
    await expect.poll(read).toBe('€1,200');

    load(PriceField);

    await expect.poll(read).toBe('Rent of 1200');
  });

  it('asks for its component after showing the text', async () => {
    const { getPreloaded } = mountField(undefined);

    await expect.poll(getPreloaded).toEqual(['price/display']);
  });

  it('follows the value', async () => {
    const { read, load, value } = mountField({ amount: 1200 });
    load(PriceField);
    await expect.poll(read).toBe('Rent of 1200');

    value.set({ amount: 900 });

    await expect.poll(read).toBe('Rent of 900');
  });

  it('passes on what somebody chose', async () => {
    const { load, chosen } = mountField(undefined, 'filter');
    load(PriceField);

    await userEvent.click(await screen.findByRole('button'));

    expect(chosen).toHaveBeenCalledWith({ max: 1000 });
  });

  it.each([
    [82, { unit: 'm²' }, '82 m²'],
    [2024, { settings: { format: 'year' } }, '2024'],
    [40, { settings: { format: 'percent' } }, '40%'],
    [['Lift', 'Garden'], {}, 'Lift, Garden'],
    [false, {}, 'No'],
    ['2026-03-09', {}, 'Mar 9, 2026'],
    [{ value: 12, unit: 'kg' }, {}, '12 kg'],
    ['AT', { type: 'country' }, 'Austria'],
    ['nowhere', { type: 'country' }, 'nowhere'],
  ])('writes %j as text', async (value, attribute, text) => {
    const { read } = mountField(value, 'display', attribute);

    await expect.poll(read).toBe(text);
  });

  function mountField(
    start: unknown,
    surface: FieldSurface = 'display',
    changes: Partial<AttributeDefinition> = {},
  ) {
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    const fake = TestBed.inject(FieldRegistryFake);
    const value = signal(start);
    const chosen = vi.fn();
    const attribute = { name: 'rent', label: 'Rent', type: 'price' };
    const { nativeElement } = TestBed.createComponent(Field, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        inputBinding('surface', () => surface),
        outputBinding('valueChange', chosen),
      ],
    });
    return {
      value,
      chosen,
      read: () => (nativeElement as HTMLElement).textContent.trim(),
      load: (component: Type<unknown>) =>
        fake.setFields({
          'price/display': component,
          'price/filter': component,
        }),
      getPreloaded: () => fake.getPreloaded(),
    };
  }
});

@Component({
  selector: 'core-price-field',
  template: `<button (click)="valueChange.emit({ max: 1000 })">
    {{ attribute().label }} of {{ value()?.amount }}
  </button>`,
})
class PriceField {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<{ amount: number }>();
  readonly valueChange = output<unknown>();
}
