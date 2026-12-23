import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { MyThings } from './my-things';

describe(MyThings, () => {
  it('takes the newest first, unless another is preferred', () => {
    const things = createThings();
    things.save({ id: '1', kind: 'bike', name: 'Old', says: {} });
    things.save({ id: '2', kind: 'bike', name: '', says: { make: 'Norvik' } });
    expect(readNames(things)).toEqual(['Norvik', 'Old']);

    things.prefer('1');

    expect(readNames(things)).toEqual(['Old', 'Norvik']);
  });

  it('changes one where it is, and forgets one', () => {
    const things = createThings();
    things.save({ id: '1', kind: 'bike', name: 'Old', says: {} });
    things.save({ id: '2', kind: 'bike', name: 'New', says: {} });

    things.save({ id: '1', kind: 'bike', name: 'Rusty', says: {} });
    things.drop('2');

    expect(readNames(things)).toEqual(['Rusty']);
  });

  it('keeps quiet about kinds the market does not know', () => {
    const things = createThings();

    things.save({ id: '1', kind: 'boat', name: 'Anna', says: {} });

    expect(readNames(things)).toEqual([]);
    expect(things.find('1')?.name).toBe('Anna');
  });

  const readNames = (things: MyThings) => things.all().map(({ name }) => name);

  function createThings() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'wheels',
          things: {
            bike: {
              label: 'Bike',
              attributes: [{ name: 'make', label: 'Make', type: 'text' }],
            },
          },
        }),
        provideBrowserStorageFake(),
      ],
    });
    return TestBed.inject(MyThings);
  }
});
