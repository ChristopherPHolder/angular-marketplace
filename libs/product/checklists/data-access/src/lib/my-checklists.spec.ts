import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { MyChecklists } from './my-checklists';

describe(MyChecklists, () => {
  it('puts a new list first, and changes one where it is', () => {
    const lists = createLists();
    lists.keep({ listingId: 'a:1', title: 'Kiln', tasks: [] });
    lists.keep({ listingId: 'a:2', title: 'Pony', tasks: [] });

    lists.keep({
      listingId: 'a:1',
      title: 'Kiln',
      tasks: [{ name: 'Power', isDone: true }],
    });

    expect(lists.all().map(({ title }) => title)).toEqual(['Pony', 'Kiln']);
    expect(lists.tasksFor('a:1', ['Power', 'Room'])).toEqual([
      { name: 'Power', isDone: true },
      { name: 'Room', isDone: false },
    ]);
  });

  it('forgets a list when asked', () => {
    const lists = createLists();
    lists.keep({ listingId: 'a:1', title: 'Kiln', tasks: [] });

    lists.drop('a:1');

    expect(lists.all()).toEqual([]);
  });

  function createLists() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'things' }),
        provideBrowserStorageFake(),
      ],
    });
    return TestBed.inject(MyChecklists);
  }
});
