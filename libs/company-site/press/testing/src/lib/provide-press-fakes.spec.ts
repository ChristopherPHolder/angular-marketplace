import { TestBed } from '@angular/core/testing';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { providePressFakes, releaseWith } from './provide-press-fakes';

describe(providePressFakes, () => {
  it('answers with the releases a test made up', async () => {
    TestBed.configureTestingModule({ providers: [providePressFakes()] });
    TestBed.inject(ArticleRepositoryFake).setArticles([
      releaseWith({ id: 'demo:1' }),
    ]);

    const { items } = await TestBed.inject(ArticleRepository).list({
      filters: { kind: 'press-release', status: 'published' },
    });

    expect(items.map(({ id }) => id)).toEqual(['demo:1']);
  });
});
