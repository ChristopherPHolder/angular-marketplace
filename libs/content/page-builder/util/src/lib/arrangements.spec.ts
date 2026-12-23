import { SECTION_ARRANGEMENTS, arrangementOf } from './arrangements';

describe(arrangementOf, () => {
  it('stacks what is arranged in a way that is gone', () => {
    expect(arrangementOf('carousel-of-1999').name).toBe('stack');
  });

  it('starts each of them with something that fits', () => {
    const starts = SECTION_ARRANGEMENTS.flatMap(({ name, options }) =>
      options ? [[name, options.read({})]] : [],
    );

    expect(Object.fromEntries(starts)).toMatchObject({
      columns: { columns: 2, split: 'equal' },
      swiper: { perView: 3 },
      tabs: { position: 'top' },
    });
  });
});
