import {
  AddressParams,
  PageAddress,
  PageKey,
  PageState,
} from '@marketplace/core/page-state/util';
import { TestBed } from '@angular/core/testing';
import {
  CHOSEN_PARTS,
  CHOSEN_QUANTITY,
  CHOSEN_TIME,
  CHOSEN_VARIANT,
} from './listing-choice';

describe('what somebody chose', () => {
  it('comes back with a link', () => {
    const address = addressOf((page) => {
      page.set(CHOSEN_VARIANT, { Size: '42', Colour: 'Black' });
      page.set(CHOSEN_QUANTITY, 2);
      page.set(CHOSEN_TIME, { from: '2026-05-04', to: '2026-05-08' });
      page.set(CHOSEN_PARTS, [{ id: 'a,1', quantity: 3, name: 'Lid' }]);
    });

    expect(address).toEqual({
      'v.Size': '42',
      'v.Colour': 'Black',
      quantity: '2',
      from: '2026-05-04',
      to: '2026-05-08',
      parts: 'a%2C1*3',
    });
    expect(read(CHOSEN_VARIANT, address)).toEqual({
      Size: '42',
      Colour: 'Black',
    });
    expect(read(CHOSEN_TIME, address)).toEqual({
      from: '2026-05-04',
      to: '2026-05-08',
    });
    // The address has no names. Whoever offers the parts knows them.
    expect(read(CHOSEN_PARTS, address)).toEqual([{ id: 'a,1', quantity: 3 }]);
  });

  it.each(['0', '-1', '1.5', 'many', '1e9'])(
    "isn't a quantity of “%s”",
    (quantity) => {
      expect(read(CHOSEN_QUANTITY, { quantity })).toBeUndefined();
    },
  );

  it('leaves out an end before the start, and a start that is no day', () => {
    expect(read(CHOSEN_TIME, { from: '2026-05-04', to: '2026-05-01' })).toEqual(
      { from: '2026-05-04' },
    );
    expect(read(CHOSEN_TIME, { from: 'soon' })).toBeUndefined();
  });

  it('leaves out parts nobody can read', () => {
    expect(read(CHOSEN_PARTS, { parts: 'lid*2,%E0*1,cup*0,box' })).toEqual([
      { id: 'lid', quantity: 2 },
    ]);
  });

  const read = <T>({ address }: PageKey<T>, params: AddressParams) =>
    address?.read(params);

  function addressOf(choose: (page: PageState) => void) {
    choose(TestBed.inject(PageState));
    return TestBed.inject(PageAddress).params();
  }
});
