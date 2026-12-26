import { TestBed } from '@angular/core/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { SavedSearchRepositoryFake } from '@marketplace/entities/saved-search/testing';
import { provideSavedSearchesFakes } from '@marketplace/search/saved-searches/testing';
import { searchSave, searchSaveState } from './search-save';

const QUERY = 'f.categoryId=demo%3A1&q=oak';

describe('search.save', () => {
  it('saves a search under a name people know, and lets it go again', async () => {
    const { repository, isSaved } = setUp();
    const save = () =>
      TestBed.runInInjectionContext(() => searchSave({ query: QUERY }));

    await save();

    await expect.poll(() => isSaved({ query: QUERY })).toBe(true);
    const { items } = await repository.list();
    expect(items).toMatchObject([{ name: 'oak, Tables', query: QUERY }]);

    await save();

    await expect.poll(() => isSaved({ query: QUERY })).toBe(false);
  });

  it('keeps what a visitor asked for and had saved long ago', async () => {
    const { repository } = setUp();
    const save = (params = {}) =>
      TestBed.runInInjectionContext(() =>
        searchSave({ query: QUERY, ...params }),
      );
    await save();

    await save({ turnOn: 'yes' });

    expect((await repository.list()).items).toHaveLength(1);
  });

  it('says so when it doesn’t work', async () => {
    const { repository } = setUp();
    repository.refuse(500);

    await TestBed.runInInjectionContext(() => searchSave({ query: QUERY }));

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { tone: 'danger' },
    ]);
  });

  function setUp() {
    TestBed.configureTestingModule({
      providers: [provideSavedSearchesFakes({ searches: [] })],
    });
    TestBed.inject(CategoryRepositoryFake).set([
      categoryMother.build({ id: 'demo:1', name: 'Tables' }),
    ]);
    return {
      repository: TestBed.inject(SavedSearchRepositoryFake),
      isSaved: TestBed.runInInjectionContext(searchSaveState),
    };
  }
});
