import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  providePressFakes,
  releaseWith,
} from '@marketplace/company-site/press/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { LatestPressReleasesWidget } from './latest-press-releases-widget';

describe(LatestPressReleasesWidget, () => {
  it('leads to the last few, the newest first', async () => {
    mountLatest(
      [
        releaseWith({
          id: 'demo:1',
          title: 'A pier',
          publishedAt: '2026-01-01T12:00:00Z',
        }),
        releaseWith({
          id: 'demo:2',
          title: 'A bridge',
          publishedAt: '2026-02-01T12:00:00Z',
        }),
        releaseWith({
          id: 'demo:3',
          title: 'A boat',
          publishedAt: '2025-02-01T12:00:00Z',
        }),
      ],
      { count: 2 },
    );

    const bridge = await screen.findByRole('link', { name: 'A bridge' });
    expect(bridge).toHaveProperty(
      'pathname',
      '/company-site/press/press-release/demo:2',
    );
    expect(screen.getByText('Feb 1, 2026')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('A boat')).toBeNull();
  });

  it('takes no room while there is nothing to tell', async () => {
    mountLatest([]);

    const heading = await screen.findByText('What we told the press');
    await expect.poll(() => heading.closest('[hidden]')).not.toBeNull();
  });

  function mountLatest(
    releases: readonly ReturnType<typeof releaseWith>[],
    options = {},
  ) {
    TestBed.configureTestingModule({
      providers: [providePressFakes(), provideWidget({ options })],
    });
    TestBed.inject(ArticleRepositoryFake).setArticles(releases);
    TestBed.createComponent(LatestPressReleasesWidget);
  }
});
