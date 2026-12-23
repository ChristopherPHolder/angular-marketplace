import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  contentPage,
  providePageBuilderFakes,
} from '@marketplace/content/page-builder/testing';
import { article } from '@marketplace/content/articles/testing';
import { ContentPagesPage } from './content-pages-page';

describe(ContentPagesPage, () => {
  it('has only pages, no guides or news', async () => {
    await openPage();

    expect(await screen.findByRole('link', { name: 'About us' })).toBeTruthy();
    expect(screen.queryByText('Winter tyres')).toBeNull();
  });

  it('starts a page with sections in it, and opens it', async () => {
    const { fake, router } = await openPage('/?new=yes');
    const dialog = await screen.findByRole('dialog');

    await userEvent.type(within(dialog).getByLabelText('Title'), 'Spring sale');
    await userEvent.click(
      within(dialog).getByRole('radio', { name: /^Something on offer/ }),
    );
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Start building' }),
    );

    await expect.poll(() => fake.getArticles()).toHaveLength(3);
    const started = fake
      .getArticles()
      .find(({ slug }) => slug === 'spring-sale');
    expect(started).toMatchObject({ kind: 'page', status: 'draft' });
    expect(
      started?.body.filter(({ kind }) => kind === 'section').length,
    ).toBeGreaterThan(3);
    await expect
      .poll(() => router.url)
      .toBe(
        `/wheels/content/page-builder/page-builder/${encodeURI(started?.id ?? '')}`,
      );
  });

  it('copies one, and opens the copy', async () => {
    const { fake, router } = await openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Copy About us' }),
    );

    await expect
      .poll(() => router.url)
      .toContain('/page-builder/page-builder/');
    expect(fake.getArticles().map(({ title }) => title)).toContain(
      'Copy of About us',
    );
  });

  it('removes one that nobody sees', async () => {
    const { fake } = await openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove About us' }),
    );

    await expect.poll(() => fake.getArticles()).toHaveLength(1);
    expect(await screen.findByText('No pages here')).toBeTruthy();
  });

  async function openPage(url = '/') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: ContentPagesPage },
          { path: '**', children: [] },
        ]),
        providePageBuilderFakes({
          articles: [contentPage(), article({ id: 'demo:2' })],
        }),
      ],
    });
    await RouterTestingHarness.create(url);
    return {
      fake: TestBed.inject(ArticleRepositoryFake),
      router: TestBed.inject(Router),
    };
  }
});
