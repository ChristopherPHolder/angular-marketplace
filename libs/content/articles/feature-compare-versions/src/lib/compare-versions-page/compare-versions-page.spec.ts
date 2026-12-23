import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  ArticleSeed,
  article,
  provideArticleFakes,
  provideRouteId,
} from '@marketplace/content/articles/testing';
import { CompareVersionsPage } from './compare-versions-page';

const HISTORY: ArticleSeed['history'] = [
  {
    id: 'one',
    at: '2026-10-01T08:00:00.000Z',
    kind: 'changed',
    side: 'staff',
    personName: 'Edda Editor',
    isMine: true,
    changes: [{ field: 'title', from: 'Autumn tyres', to: 'Winter tyres' }],
  },
];

describe(CompareVersionsPage, () => {
  it('says what changed, and where', async () => {
    openPage({ history: HISTORY });

    await screen.findByText('Places that are different: 1');

    const heading = screen.getByRole('heading', { name: /Winter/ });
    expect(heading.querySelector('del')?.textContent).toContain('Autumn');
    expect(heading.querySelector('ins')?.textContent).toContain('Winter');
    const older = screen.getByLabelText<HTMLSelectElement>('Older version');
    expect(older.selectedOptions[0].text).toMatch(/Before.*Edda Editor/);
  });

  it('hides what stayed the same', async () => {
    openPage({ history: HISTORY });
    expect(
      await screen.findByRole('heading', { name: 'In October' }),
    ).toBeTruthy();

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only what changed' }),
    );

    expect(screen.queryByRole('heading', { name: 'In October' })).toBeNull();
  });

  it('goes back without changing what people read', async () => {
    const online = article({ status: 'published' });
    const { fake, router } = openPage({
      articles: [{ ...online, changes: { ...online, title: 'Winter wheels' } }],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go back to the older one' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/content/articles/article-editor/demo:1');
    expect(fake.getArticles()[0]).toMatchObject({
      title: 'Winter tyres',
      status: 'published',
      changes: { title: 'Winter tyres' },
    });
  });

  it('says so when there is nothing to compare', async () => {
    openPage();

    expect(
      await screen.findByText('There is only one version so far'),
    ).toBeTruthy();
  });

  function openPage(seed: ArticleSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideArticleFakes(seed),
        provideRouteId('demo:1'),
      ],
    });
    TestBed.createComponent(CompareVersionsPage);
    return {
      fake: TestBed.inject(ArticleRepositoryFake),
      router: TestBed.inject(Router),
    };
  }
});
