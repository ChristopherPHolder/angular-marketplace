import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideWidgetsForWebsitesFakes } from '@marketplace/developers/widgets-for-websites/testing';
import { WebsiteWidgetsRow } from '../read-website-widgets';
import { WebsiteWidgetsPage } from '../website-widgets-page/website-widgets-page';

describe(WebsiteWidgetsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Shop window' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Single offer' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Shop window' });

    await userEvent.type(screen.getByRole('searchbox'), 'Single offer');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Shop window' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Single offer' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Shop window' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Shop window' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Shop window' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Shop window' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Shop window: Live' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', live: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/developers/widgets-for-websites/website-widgets';
  const ROWS: readonly WebsiteWidgetsRow[] = [
    {
      id: 'row-1',
      name: 'Shop window',
      shows: 'Your newest listings',
      width: '600',
      live: true,
    },
    {
      id: 'row-2',
      name: 'Single offer',
      shows: 'One listing with a button',
      width: '320',
      live: true,
    },
    {
      id: 'row-3',
      name: 'Ratings badge',
      shows: 'Your rating and reviews',
      width: '200',
      live: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideWidgetsForWebsitesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(WebsiteWidgetsPage);
    return api;
  }
});
