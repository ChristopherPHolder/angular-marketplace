import { TestBed } from '@angular/core/testing';
import { ApprovalsStore } from '@marketplace/content/approvals/data-access';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { provideApprovalsFakes } from './provide-approvals-fakes';

describe(provideApprovalsFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApprovalsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes({
          articles: [articleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
