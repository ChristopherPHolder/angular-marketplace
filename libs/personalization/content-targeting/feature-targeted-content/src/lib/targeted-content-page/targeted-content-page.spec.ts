import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import {
  ContentTargetingSeed,
  provideContentTargetingFakes,
} from '@marketplace/personalization/content-targeting/testing';
import { TargetedContentPage } from '../targeted-content-page/targeted-content-page';

describe(TargetedContentPage, () => {
  it('shows what there is', async () => {
    const articles = articleMother.list(3, {});
    await openPage({ articles });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Targeted content',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      articles: [
        articleMother.build({ id: 'demo:1', title: 'Lantern' }),
        articleMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ articles: articleMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const articles = articleMother.list(1, {});
    await openPage({ articles }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ArticleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ articles: articleMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ArticleRepositoryFake)
          .getArticles()
          .map(({ status }) => status),
      )
      .toEqual(['scheduled', 'scheduled']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = articleMother.list(2);
    await openPage(
      {
        articles: [
          { ...first, status: 'draft' },
          { ...second, status: 'scheduled' },
        ],
      },
      '?status=scheduled',
    );

    expect(
      (await screen.findAllByText(articleTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(articleTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ContentTargetingSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideContentTargetingFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: TargetedContentPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ArticleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
