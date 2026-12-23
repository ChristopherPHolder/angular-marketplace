import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SearchEnginesSeed,
  provideSearchEnginesFakes,
} from '@marketplace/content/search-engines/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Page } from '@marketplace/core/api/util';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { SearchEngineCheckPage } from '../search-engine-check-page/search-engine-check-page';

describe(SearchEngineCheckPage, () => {
  it('shows the newest', async () => {
    openPage({ articles: [articleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          articleTitle(articleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ articles: articleMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ articles: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(articleTitle(articleMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Page titles/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/content/search-engines/page-titles');
  });

  function openPage(seed: SearchEnginesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSearchEnginesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ArticleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SearchEngineCheckPage);
    return fake;
  }
});
