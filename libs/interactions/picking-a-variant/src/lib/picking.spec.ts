import { choiceFor, responseTo } from './picking';
import { Variant, pick, valuesOf, variantOf } from './variants';

const redSmall = createShirt('red', 'S', { image: 0 });
const redMedium = createShirt('red', 'M', { image: 0, isAvailable: false });
const blueSmall = createShirt('blue', 'S', { image: 3 });
const blueLarge = createShirt('blue', 'L', { image: 3 });
const shirts = [redSmall, redMedium, blueSmall, blueLarge];

describe(variantOf, () => {
  it('waits until everything is picked', () => {
    expect(variantOf(shirts, { color: 'blue' })).toBeUndefined();
    expect(variantOf(shirts, { color: 'blue', size: 'L' })).toBe(blueLarge);
  });
});

describe(pick, () => {
  it('keeps the rest where that exists', () => {
    expect(pick(shirts, { color: 'red', size: 'S' }, 'color', 'blue')).toEqual({
      color: 'blue',
      size: 'S',
    });
  });

  it('moves to one that can be bought instead of a dead end', () => {
    expect(pick(shirts, { color: 'blue', size: 'L' }, 'color', 'red')).toEqual({
      color: 'red',
      size: 'S',
    });
  });

  it('changes as little as possible', () => {
    const variants = [
      createVariant({ color: 'red', size: 'S', fit: 'slim' }),
      createVariant({ color: 'red', size: 'L', fit: 'slim' }),
      createVariant({ color: 'blue', size: 'L', fit: 'wide' }),
    ];

    expect(
      pick(variants, { color: 'blue', size: 'L', fit: 'wide' }, 'color', 'red'),
    ).toEqual({ color: 'red', size: 'L', fit: 'slim' });
  });

  it('picks nothing behind anyones back', () => {
    expect(pick(shirts, {}, 'color', 'red')).toEqual({ color: 'red' });
    expect(pick(shirts, { color: 'red' }, 'size', 'XXL')).toEqual({
      color: 'red',
    });
  });
});

describe(valuesOf, () => {
  it('says what is gone and what changes the color', () => {
    expect(valuesOf(shirts, { color: 'red', size: 'S' }, 'size')).toEqual([
      { value: 'S', isPicked: true, state: 'available' },
      { value: 'M', isPicked: false, state: 'sold-out' },
      { value: 'L', isPicked: false, state: 'other' },
    ]);
  });
});

describe(responseTo, () => {
  it('slides to another color, but not for another size', () => {
    expect(responseTo('slide-to-the-image', redSmall, blueSmall)).toEqual({
      image: 3,
      slides: true,
      closesSheet: false,
    });
    expect(
      responseTo('slide-to-the-image', blueSmall, blueLarge),
    ).not.toHaveProperty('image');
  });

  it('keeps the sheet open for something sold out', () => {
    expect(responseTo('open-a-sheet', redSmall, blueSmall).closesSheet).toBe(
      true,
    );
    expect(responseTo('open-a-sheet', redSmall, redMedium).closesSheet).toBe(
      false,
    );
  });
});

describe(choiceFor, () => {
  it('needs no sheet on a desktop', () => {
    expect(choiceFor('desktop', 'open-a-sheet')).toBe('update-in-place');
    expect(choiceFor('phone', 'open-a-sheet')).toBe('open-a-sheet');
  });
});

function createShirt(
  color: string,
  size: string,
  more: Partial<Variant>,
): Variant {
  return { ...createVariant({ color, size }), ...more };
}

function createVariant(options: Variant['options']): Variant {
  return { id: Object.values(options).join('-'), options, isAvailable: true };
}
