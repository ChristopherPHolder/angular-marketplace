import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ProductTourSeed,
  provideProductTourFakes,
} from '@marketplace/company-site/product-tour/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { FeaturesPage } from '../features-page/features-page';

describe(FeaturesPage, () => {
  it('shows what there is', async () => {
    const articles = articleMother.list(3, { kind: 'feature' });
    await openPage({ articles });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Features' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      articles: [
        articleMother.build({
          id: 'demo:1',
          title: 'Lantern',
          kind: 'feature',
        }),
        articleMother.build({
          id: 'demo:2',
          title: 'Compass',
          kind: 'feature',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { articles: articleMother.list(2, { kind: 'feature' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const articles = articleMother.list(1, { kind: 'feature' });
    await openPage({ articles }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ArticleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: ProductTourSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideProductTourFakes(seed),
        provideRouter(
          [{ path: 'page', component: FeaturesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ArticleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
