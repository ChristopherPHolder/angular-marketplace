import { defineOptions } from './define-options';
import {
  anyNumber,
  listOf,
  oneOf,
  text,
  texts,
  wholeNumber,
  yesNo,
} from './option-fields';

const PLACE = defineOptions({
  row: wholeNumber({ standard: 1, min: 1, max: 9 }, 'Row'),
});
const OPTIONS = defineOptions({
  look: oneOf(['underline', 'filled-in'], 'Look'),
  onPhone: oneOf({ stack: 'Below each other', swiper: 'A row' }, 'Phone'),
  size: oneOf(['small', 'large'], 'Size', 'large'),
  columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
  perView: anyNumber({ standard: 1.2, min: 1, max: 4 }, 'In view'),
  dividers: yesNo(false, 'Lines between'),
  title: text('More', 'Title'),
  places: listOf(PLACE, 'Places', { item: 'Place', add: 'Add', remove: 'No' }),
});

const LEVELS = defineOptions({
  names: texts(['Low', 'High'], 'Names'),
  marks: listOf(
    PLACE,
    'Marks',
    { item: 'Mark', add: 'Add', remove: 'No' },
    undefined,
    [{ row: 2 }],
  ),
});

describe(defineOptions, () => {
  it('starts with the standard of every field', () => {
    expect(OPTIONS.standard).toEqual({
      look: 'underline',
      onPhone: 'stack',
      size: 'large',
      columns: 2,
      perView: 1.2,
      dividers: false,
      title: 'More',
      places: [],
    });
  });

  it('takes over what makes sense', () => {
    const options = {
      look: 'filled-in',
      onPhone: 'swiper',
      size: 'small',
      columns: 3,
      perView: 2.5,
      dividers: true,
      title: 'Similar',
      places: [{ row: 4 }],
    };

    expect(OPTIONS.read(options)).toEqual(options);
  });

  it('falls back to the standard for everything else', () => {
    expect(
      OPTIONS.read({
        look: 'neon',
        onPhone: 3,
        size: null,
        columns: '3',
        perView: NaN,
        dividers: 'yes',
        title: '  ',
        places: 'everywhere',
        unknown: true,
      }),
    ).toEqual(OPTIONS.standard);
  });

  it('keeps numbers within their limits, and whole where they have to be', () => {
    expect(OPTIONS.read({ columns: 40, perView: 0 })).toMatchObject({
      columns: 4,
      perView: 1,
    });
    expect(OPTIONS.read({ columns: 2.6 }).columns).toBe(3);
  });

  it('repairs each of a list by itself', () => {
    const places = [
      { row: 3 },
      null,
      { row: 'first' },
      'nonsense',
      { row: 99 },
    ];

    expect(OPTIONS.read({ places }).places).toEqual([
      { row: 3 },
      { row: 1 },
      { row: 1 },
      { row: 1 },
      { row: 9 },
    ]);
  });

  it('starts lists with what a declaration gives them', () => {
    expect(LEVELS.standard).toEqual({
      names: ['Low', 'High'],
      marks: [{ row: 2 }],
    });
    expect(LEVELS.read({ names: [], marks: [] })).toEqual({
      names: [],
      marks: [],
    });
  });

  it('leaves out of several texts what is no text', () => {
    expect(LEVELS.read({ names: ['Mild', 3, ' ', 'Hot'] }).names).toEqual([
      'Mild',
      'Hot',
    ]);
    expect(LEVELS.read({ names: 'Mild' }).names).toEqual(['Low', 'High']);
  });

  it('makes labels of words that have none', () => {
    const { look, onPhone } = OPTIONS.fields;

    expect(look).toHaveProperty('choices.1.label', 'Filled in');
    expect(onPhone).toHaveProperty('choices.1.label', 'A row');
  });

  it('knows the types without anybody writing them down', () => {
    const { look, columns, places } = OPTIONS.read({});

    expectTypeOf(look).toEqualTypeOf<'underline' | 'filled-in'>();
    expectTypeOf(columns).toEqualTypeOf<number>();
    expectTypeOf(places).toEqualTypeOf<readonly { readonly row: number }[]>();
  });
});
