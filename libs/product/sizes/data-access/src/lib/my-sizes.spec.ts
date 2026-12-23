import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { MySizes } from './my-sizes';

describe(MySizes, () => {
  it('finds a size by what was measured, until somebody knows better', () => {
    const { sizes, sizeOf } = createSizes();
    expect(sizeOf()).toBeUndefined();

    sizes.measure({ name: 'head', value: 56.5 });
    expect(sizeOf()).toEqual({ name: 'M', from: 'measured' });

    sizes.say('hat', 'L');
    expect(sizeOf()).toEqual({ name: 'L', from: 'said' });

    sizes.say('hat', undefined);
    expect(sizeOf()).toEqual({ name: 'M', from: 'measured' });
  });

  it('forgets a measure that was taken back', () => {
    const { sizes, sizeOf } = createSizes();
    sizes.measure({ name: 'head', value: 56.5 });

    sizes.measure({ name: 'head' });

    expect(sizes.measures()).toEqual({});
    expect(sizeOf()).toBeUndefined();
  });

  it('ignores a size this kind does not come in', () => {
    const { sizes, sizeOf } = createSizes();

    sizes.say('hat', '42');

    expect(sizeOf()).toBeUndefined();
  });

  function createSizes() {
    TestBed.configureTestingModule({
      providers: [
        provideBrowserStorageFake(),
        provideMarket({
          catalog: {
            hat: {
              label: 'Hats',
              attributes: [
                {
                  name: 'sizes',
                  label: 'Sizes',
                  type: 'table',
                  settings: {
                    columns: [
                      { name: 'size', label: 'Size' },
                      { name: 'head', label: 'Head', unit: 'cm' },
                    ],
                    standard: ['S | 54-56', 'M | 56-58', 'L | 58-60'],
                  },
                },
              ],
            },
          },
        }),
      ],
    });
    const sizes = TestBed.inject(MySizes);
    return {
      sizes,
      sizeOf: () => sizes.sizeOf('hat', sizes.kinds()[0].chart),
    };
  }
});
