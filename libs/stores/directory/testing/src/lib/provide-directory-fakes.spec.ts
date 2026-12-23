import { TestBed } from '@angular/core/testing';
import { StoreRepository } from '@marketplace/entities/store/data-access';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import { provideDirectoryFakes } from './provide-directory-fakes';

describe(provideDirectoryFakes, () => {
  it('starts with a few stores', async () => {
    TestBed.configureTestingModule({ providers: [provideDirectoryFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DirectoryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDirectoryFakes({
          stores: [storeMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(StoreRepositoryFake).getStores()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDirectoryFakes()] });
    TestBed.inject(StoreRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StoreRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
