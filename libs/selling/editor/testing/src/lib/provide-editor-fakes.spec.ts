import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { EditorStore } from '@marketplace/selling/editor/data-access';
import { provideEditorFakes } from './provide-editor-fakes';

describe(provideEditorFakes, () => {
  it('starts with a listing somebody began', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideEditorFakes({
          listings: [
            listingMother.build({ id: 'demo:1', status: 'draft' }),
            listingMother.build({ id: 'demo:2', status: 'live' }),
          ],
        }),
        provideApiClientFake(),
      ],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EditorStore).drafts(),
    );

    await expect.poll(() => page.value()?.total).toBe(1);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEditorFakes({
          listings: [listingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ListingRepositoryFake).getListings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEditorFakes()] });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
