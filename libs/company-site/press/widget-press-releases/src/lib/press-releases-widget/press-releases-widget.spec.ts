import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  providePressFakes,
  releaseWith,
} from '@marketplace/company-site/press/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { PressReleasesWidget } from './press-releases-widget';

describe(PressReleasesWidget, () => {
  it('sorts what is older by year', async () => {
    mountReleases();

    await screen.findByRole('heading', { name: 'A bridge' });
    const lastYear = screen.getByRole('region', { name: '2025' });
    expect(lastYear.textContent).toContain('A pier');
    expect(lastYear.textContent).not.toContain('A bridge');
  });

  it('finds the ones with a word in them', async () => {
    mountReleases();
    await screen.findByRole('link', { name: 'A bridge' });

    await userEvent.type(screen.getByRole('searchbox'), 'pier');

    await expect
      .poll(() => screen.getAllByRole('link').map((link) => link.textContent))
      .toEqual(['A pier']);

    await userEvent.type(screen.getByRole('searchbox'), 'xyz');

    expect(
      await screen.findByText('Nothing found. Try another word, or ask us.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('shows older ones when somebody asks for them', async () => {
    mountReleases({ count: 1 });
    await screen.findByRole('link', { name: 'A bridge' });
    expect(screen.queryByRole('link', { name: 'A boat' })).toBeNull();

    await userEvent.click(
      screen.getByRole('button', { name: 'Show older ones' }),
    );

    expect(await screen.findByRole('link', { name: 'A boat' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.queryByRole('button', { name: 'Show older ones' }),
    ).toBeNull();
  });

  it('can be tried again when it fails', async () => {
    const fake = mountReleases({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('link', { name: 'A bridge' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountReleases(options = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [providePressFakes(), provideWidget({ options })],
    });
    const fake = TestBed.inject(ArticleRepositoryFake);
    fake.setArticles(
      [
        ['A bridge', '2026-02-01T12:00:00Z'],
        ['A pier', '2025-11-01T12:00:00Z'],
        ['A boat', '2024-05-01T12:00:00Z'],
      ].map(([title, publishedAt], index) =>
        releaseWith({ id: `demo:${index + 1}`, title, publishedAt }),
      ),
    );
    fake.refuse(refusal);
    TestBed.createComponent(PressReleasesWidget);
    return fake;
  }
});
