import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSystemFakes } from '@marketplace/operations/system/testing';
import { ServiceStatusRow } from '../read-service-status';
import { ServiceStatusPage } from '../service-status-page/service-status-page';

describe(ServiceStatusPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Search' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Payments' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Search' });

    await userEvent.type(screen.getByRole('searchbox'), 'Payments');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Search' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Payments' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Search' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Search' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Search' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Search' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/operations/system/service-status';
  const ROWS: readonly ServiceStatusRow[] = [
    {
      id: 'row-1',
      service: 'Search',
      state: 'Running',
      answers: '41 ms',
      since: '2026-01-10',
    },
    {
      id: 'row-2',
      service: 'Payments',
      state: 'Running',
      answers: '180 ms',
      since: '2026-02-22',
    },
    {
      id: 'row-3',
      service: 'Pictures',
      state: 'Slow',
      answers: '940 ms',
      since: '2026-03-09',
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
    TestBed.createComponent(ServiceStatusPage);
    return api;
  }
});
