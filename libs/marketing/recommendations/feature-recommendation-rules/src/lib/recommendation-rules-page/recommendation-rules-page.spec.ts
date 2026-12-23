import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideRecommendationsFakes } from '@marketplace/marketing/recommendations/testing';
import { RecommendationRulesRow } from '../read-recommendation-rules';
import { RecommendationRulesPage } from '../recommendation-rules-page/recommendation-rules-page';

describe(RecommendationRulesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Just looked at' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Come back' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Just looked at' });

    await userEvent.type(screen.getByRole('searchbox'), 'Come back');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Just looked at' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Come back' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Clicks' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Big spenders', 'Come back', 'Just looked at']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Just looked at' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Just looked at' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Just looked at' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Just looked at' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Just looked at: Active' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', active: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/marketing/recommendations/recommendation-rules';
  const ROWS: readonly RecommendationRulesRow[] = [
    {
      id: 'row-1',
      rule: 'Just looked at',
      shown: 'Everyone',
      shows: 'Things close to the last one',
      clicks: 5120,
      active: true,
    },
    {
      id: 'row-2',
      rule: 'Come back',
      shown: 'Buyers away a month',
      shows: 'New in their categories',
      clicks: 870,
      active: true,
    },
    {
      id: 'row-3',
      rule: 'Big spenders',
      shown: 'Regulars',
      shows: 'Listings above 500',
      clicks: 214,
      active: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RecommendationRulesPage);
    return api;
  }
});
