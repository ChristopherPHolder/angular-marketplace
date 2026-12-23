import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSearchQualityFakes } from '@marketplace/analytics/search-quality/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { SearchesWithoutResultsRow } from '../read-searches-without-results';
import { SearchesWithoutResultsPage } from '../searches-without-results-page/searches-without-results-page';

describe(SearchesWithoutResultsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'winter tyres 205 55 r16' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'second hand cot' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'winter tyres 205 55 r16' });

    await userEvent.type(screen.getByRole('searchbox'), 'second hand cot');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'winter tyres 205 55 r16' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'second hand cot' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Times' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['second hand cot', 'winter tyres 205 55 r16']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove winter tyres 205 55 r16',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'winter tyres 205 55 r16' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove winter tyres 205 55 r16',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'winter tyres 205 55 r16' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/analytics/search-quality/searches-without-results';
  const ROWS: readonly SearchesWithoutResultsRow[] = [
    {
      id: 'row-1',
      typed: 'winter tyres 205 55 r16',
      times: 212,
      answerTry: 'Add a synonym',
    },
    {
      id: 'row-2',
      typed: 'second hand cot',
      times: 144,
      answerTry: 'Add a category',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSearchQualityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(SearchesWithoutResultsPage);
    return api;
  }
});
