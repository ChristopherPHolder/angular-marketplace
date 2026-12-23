import { TestBed } from '@angular/core/testing';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import {
  contentPage,
  providePageBuilderFakes,
} from './provide-page-builder-fakes';

describe(providePageBuilderFakes, () => {
  it('has a page to build, and somebody who may', async () => {
    TestBed.configureTestingModule({ providers: [providePageBuilderFakes()] });
    const store = TestBed.inject(ArticleStore);
    const page = TestBed.runInInjectionContext(() =>
      store.article(() => 'demo:1'),
    );

    await expect.poll(() => page.hasValue()).toBe(true);
    expect(page.value()).toMatchObject({ kind: 'page', title: 'About us' });
    expect(store.canWrite('page')).toBe(true);
  });

  it('changes what a test wants', () => {
    expect(contentPage({ status: 'published' }).status).toBe('published');
  });
});
