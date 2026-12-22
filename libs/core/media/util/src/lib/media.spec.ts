import { checkFile } from './check-file';
import { resizedTo, sizesOf, srcsetOf } from './picture';

describe(srcsetOf, () => {
  it('offers smaller versions, and never a larger one', () => {
    expect(srcsetOf(pictureAt('/media/loft.jpg', 500))).toBe(
      '/media/loft.jpg?w=160 160w, /media/loft.jpg?w=320 320w, ' +
        '/media/loft.jpg?w=480 480w, /media/loft.jpg?w=500 500w',
    );
  });

  it('leaves drawings and previews alone', () => {
    expect(srcsetOf(pictureAt('/media/plan.svg', 500))).toBeUndefined();
    expect(resizedTo('blob:made-up', 320)).toBe('blob:made-up');
  });

  function pictureAt(src: string, width: number) {
    return { src, alt: '', width, height: 100 };
  }
});

describe(resizedTo, () => {
  it('keeps what the address says already', () => {
    expect(resizedTo('/media/loft.jpg?v=2', 320)).toBe(
      '/media/loft.jpg?v=2&w=320',
    );
  });
});

describe(sizesOf, () => {
  it('starts with the desktop, because the first match counts', () => {
    expect(sizesOf({ phone: '100vw', desktop: '50vw' })).toBe(
      '(min-width: 900px) 50vw, 100vw',
    );
  });
});

describe(checkFile, () => {
  const photo = { name: 'loft.jpg', type: 'image/jpeg', size: 1000 };

  it('accepts a photo', () => {
    expect(checkFile(photo)).toBeUndefined();
  });

  it('refuses another kind of file', () => {
    const script = { ...photo, name: 'a.svg', type: 'image/svg+xml' };

    expect(checkFile(script)).toMatchObject({ values: { name: 'a.svg' } });
    expect(
      checkFile(script, { types: ['image/*'], maxMegabytes: 1 }),
    ).toBeUndefined();
  });

  it('says how large a file may be', () => {
    expect(checkFile({ ...photo, size: 30_000_000 })).toMatchObject({
      values: { max: 20 },
    });
  });
});
