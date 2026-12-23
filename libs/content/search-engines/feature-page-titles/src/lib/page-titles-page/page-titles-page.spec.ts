import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSearchEnginesFakes } from '@marketplace/content/search-engines/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { PageTitlesPage } from '../page-titles-page/page-titles-page';
import { PageTitlesRow } from '../read-page-titles';

describe(PageTitlesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Home' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Guides' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Home' });

    await userEvent.type(screen.getByRole('searchbox'), 'Guides');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Home' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Guides' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Characters' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Guides', 'Help', 'Home']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Home' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Home' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Home' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Home' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/content/search-engines/page-titles';
  const ROWS: readonly PageTitlesRow[] = [
    {
      id: 'row-1',
      page: 'Home',
      title: 'Bikes, boats and homes near you',
      characters: 33,
      description: 'Buy and sell with people close by',
    },
    {
      id: 'row-2',
      page: 'Guides',
      title: 'Advice before you buy',
      characters: 22,
      description: 'What buyers wish they had known',
    },
    {
      id: 'row-3',
      page: 'Help',
      title: 'Answers to your questions',
      characters: 25,
      description: 'How buying and selling work here',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSearchEnginesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(PageTitlesPage);
    return api;
  }
});
