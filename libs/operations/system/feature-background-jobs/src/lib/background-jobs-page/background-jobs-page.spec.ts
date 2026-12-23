import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSystemFakes } from '@marketplace/operations/system/testing';
import { BackgroundJobsPage } from '../background-jobs-page/background-jobs-page';
import { BackgroundJobsRow } from '../read-background-jobs';

describe(BackgroundJobsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Send reminders' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Close old auctions' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Send reminders' });

    await userEvent.type(screen.getByRole('searchbox'), 'Close old auctions');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Send reminders' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Close old auctions' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Send reminders' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Send reminders' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Send reminders' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Send reminders' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Send reminders: Went well' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', wentWell: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/operations/system/background-jobs';
  const ROWS: readonly BackgroundJobsRow[] = [
    {
      id: 'row-1',
      job: 'Send reminders',
      lastRun: '2026-03-09',
      took: '12 s',
      wentWell: true,
    },
    {
      id: 'row-2',
      job: 'Close old auctions',
      lastRun: '2026-03-09',
      took: '3 s',
      wentWell: true,
    },
    {
      id: 'row-3',
      job: 'Clean up pictures',
      lastRun: '2026-03-08',
      took: '4 min',
      wentWell: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSystemFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(BackgroundJobsPage);
    return api;
  }
});
