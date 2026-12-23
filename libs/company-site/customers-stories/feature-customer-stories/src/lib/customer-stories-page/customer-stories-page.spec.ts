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
  CustomersStoriesSeed,
  provideCustomersStoriesFakes,
} from '@marketplace/company-site/customers-stories/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { CustomerStoriesPage } from '../customer-stories-page/customer-stories-page';

describe(CustomerStoriesPage, () => {
  it('shows what there is', async () => {
    const articles = articleMother.list(3, { kind: 'story' });
    await openPage({ articles });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Customer stories',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      articles: [
        articleMother.build({ id: 'demo:1', title: 'Lantern', kind: 'story' }),
        articleMother.build({ id: 'demo:2', title: 'Compass', kind: 'story' }),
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
      { articles: articleMother.list(2, { kind: 'story' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const articles = articleMother.list(1, { kind: 'story' });
    await openPage({ articles }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ArticleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(articleTitle(articles[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(
    seed: CustomersStoriesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomersStoriesFakes(seed),
        provideRouter(
          [{ path: 'page', component: CustomerStoriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ArticleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
