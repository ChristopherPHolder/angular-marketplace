import { TestBed } from '@angular/core/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import { readMediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  provideMediaAssetRepositoryFake,
} from './media-asset-repository.fake';
import { mediaAssetMother } from './media-asset.mother';

describe(MediaAssetRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createMediaAssetRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createMediaAssetRepositoryFake();

    const created = await repository.create(mediaAssetMother.build());

    expect(fake.getMediaAssets()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createMediaAssetRepositoryFake();
    fake.setMediaAssets([mediaAssetMother.build({ status: 'processing' })]);

    await expect(
      repository.change('demo:1', { status: 'archived' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'ready' }),
    ).toMatchObject({ status: 'ready' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createMediaAssetRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createMediaAssetRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('mediaAssetMother', () => {
  it('makes complete ones that all differ', () => {
    const all = mediaAssetMother.list(12);

    expect(all.map(readMediaAsset)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createMediaAssetRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideMediaAssetRepositoryFake()],
  });
  const fake = TestBed.inject(MediaAssetRepositoryFake);
  fake.setMediaAssets(mediaAssetMother.list(5));
  return { fake, repository: TestBed.inject(MediaAssetRepository) };
}
