import { TestBed } from '@angular/core/testing';
import { CustomersStoriesStore } from '@marketplace/company-site/customers-stories/data-access';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { provideCustomersStoriesFakes } from './provide-customers-stories-fakes';

describe(provideCustomersStoriesFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({
      providers: [provideCustomersStoriesFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CustomersStoriesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCustomersStoriesFakes({
          articles: [articleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCustomersStoriesFakes()],
    });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
