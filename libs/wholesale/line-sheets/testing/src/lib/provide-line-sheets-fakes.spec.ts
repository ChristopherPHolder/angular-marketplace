import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CatalogRepository } from '@marketplace/entities/catalog/data-access';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';
import { provideLineSheetsFakes } from './provide-line-sheets-fakes';

describe(provideLineSheetsFakes, () => {
  it('starts with a few catalogs', async () => {
    TestBed.configureTestingModule({
      providers: [provideLineSheetsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LineSheetsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLineSheetsFakes({
          catalogs: [catalogMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CatalogRepositoryFake).getCatalogs()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLineSheetsFakes()] });
    TestBed.inject(CatalogRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CatalogRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
