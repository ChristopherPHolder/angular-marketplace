import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  contentPage,
  providePageBuilderFakes,
} from '@marketplace/content/page-builder/testing';
import { AskedPage, PublishedPages } from './published-pages';

describe(PublishedPages, () => {
  it('finds a page by its address, and follows it to the next one', async () => {
    const { page, asked } = ask({ slug: 'about-us' });
    await expect.poll(() => page.value()?.id).toBe('demo:1');

    asked.set({ slug: 'nowhere' });

    await expect.poll(() => page.error()).toMatchObject({ status: 404 });
  });

  it('only gives a draft to somebody who asks for it by its id', async () => {
    const { page, asked } = ask({ slug: 'soon' });
    await expect.poll(() => page.error()).toBeTruthy();

    asked.set({ slug: 'soon', draft: 'demo:2' });

    await expect.poll(() => page.hasValue() && page.value()?.slug).toBe('soon');
  });

  function ask(first: AskedPage) {
    TestBed.configureTestingModule({
      providers: [
        providePageBuilderFakes({
          articles: [
            contentPage({ status: 'published' }),
            contentPage({ id: 'demo:2', slug: 'soon' }),
          ],
        }),
      ],
    });
    const asked = signal(first);
    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PublishedPages).page(asked),
    );
    return { page, asked };
  }
});
