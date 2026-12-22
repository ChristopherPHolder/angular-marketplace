import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Picked, PickingChoice, Variant } from '../picking-a-variant';
import { VariantOption } from '../variant-option/variant-option';
import { ImageToShow, VariantPicker } from './variant-picker';

const shirts = [
  createShirt({ color: 'red', size: 'S' }, 0),
  { ...createShirt({ color: 'red', size: 'M' }, 0), isAvailable: false },
  createShirt({ color: 'blue', size: 'S' }, 3),
  createShirt({ color: 'blue', size: 'L' }, 3),
];

describe(VariantPicker, () => {
  it('knows what to buy once everything is picked', async () => {
    await mountShirts('update-in-place');

    await press('blue');
    expect(readShirt()).toBe('Pick everything');

    await press('L');
    await expect.poll(readShirt).toBe('blue-L');
  });

  it('moves to one that can be bought instead of a dead end', async () => {
    await mountShirts('update-in-place', { color: 'blue', size: 'L' });

    await press('red');

    await expect.poll(readShirt).toBe('red-S');
  });

  it('changes as little as possible', async () => {
    const { variants } = await mountShirts('update-in-place', {
      color: 'blue',
      size: 'L',
      fit: 'wide',
    });
    variants.set([
      createShirt({ color: 'red', size: 'S', fit: 'slim' }, 0),
      createShirt({ color: 'red', size: 'L', fit: 'slim' }, 0),
      createShirt({ color: 'blue', size: 'L', fit: 'wide' }, 3),
    ]);
    await expect.poll(readShirt).toBe('blue-L-wide');

    await press('red');

    await expect.poll(readShirt).toBe('red-L-slim');
  });

  it('says what is gone and what changes the color', async () => {
    await mountShirts('update-in-place', { color: 'red', size: 'S' });

    expect(getButton('S').ariaPressed).toBe('true');
    expect(getButton('M').dataset['state']).toBe('sold-out');
    expect(getButton('L').dataset['state']).toBe('other');
  });

  it('slides to another color, but not for another size', async () => {
    const { imageChange } = await mountShirts('slide-to-the-image', {
      color: 'red',
      size: 'S',
    });

    await press('blue');
    await press('L');

    expect(imageChange.mock.calls).toEqual([[{ image: 3, slides: true }]]);
  });

  it('keeps the sheet open until something can be bought', async () => {
    await mountShirts('open-a-sheet', { color: 'red' });
    await press('Choose');
    await expect.poll(isOpen).toBe(true);

    await press('M');
    await expect.poll(readShirt).toBe('red-M');
    expect(isOpen()).toBe(true);

    await press('S');
    await expect.poll(isOpen).toBe(false);
  });

  const getButton = (name: string) => screen.getByRole('button', { name });
  const press = (name: string) => userEvent.click(getButton(name));
  const readShirt = () => screen.getByRole('status').textContent;
  const isOpen = () => 'open' in screen.getByRole('group').dataset;

  async function mountShirts(choice: PickingChoice, picked: Picked = {}) {
    const variants = signal<readonly Variant[]>(shirts);
    const imageChange = vi.fn<(image: ImageToShow) => void>();
    TestBed.createComponent(Shirts, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('variants', variants),
        inputBinding('initial', () => picked),
        outputBinding('imageChange', imageChange),
      ],
    });
    await screen.findByRole('button', { name: 'S' });
    return { variants, imageChange };
  }
});

function createShirt(options: Picked, image: number): Variant {
  const id = Object.values(options).join('-');
  return { id, options, image, isAvailable: true };
}

@Component({
  selector: 'interaction-shirts',
  imports: [VariantOption, VariantPicker],
  template: `<div
      role="group"
      [interactionPickingVariant]="variants()"
      [choice]="choice()"
      [picked]="initial()"
      #picker="interactionPickingVariant"
      (imageChange)="imageChange.emit($event)"
    >
      @for (option of picker.options(); track option.name) {
        @for (value of option.values; track value.value) {
          <button
            [interactionVariantOption]="option.name"
            [value]="value.value"
          >
            {{ value.value }}
          </button>
        }
      }
    </div>
    <button type="button" (click)="picker.open()">Choose</button>
    <output>{{ picker.variant()?.id ?? 'Pick everything' }}</output>`,
})
class Shirts {
  readonly choice = input.required<PickingChoice>();
  readonly variants = input.required<readonly Variant[]>();
  readonly initial = input.required<Picked>();
  readonly imageChange = output<ImageToShow>();
}
