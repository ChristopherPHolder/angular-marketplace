import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideLegalFakes } from '@marketplace/studio/legal/testing';
import { RequiredNoticesRow } from '../read-required-notices';
import { RequiredNoticesPage } from '../required-notices-page/required-notices-page';

describe(RequiredNoticesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Price per kilogram' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Energy label' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Price per kilogram' });

    await userEvent.type(screen.getByRole('searchbox'), 'Energy label');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Price per kilogram' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Energy label' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Price per kilogram' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Price per kilogram' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Price per kilogram' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Price per kilogram' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/studio/legal/required-notices';
  const ROWS: readonly RequiredNoticesRow[] = [
    {
      id: 'row-1',
      notice: 'Price per kilogram',
      where: 'Search and listing',
      country: 'All',
    },
    {
      id: 'row-2',
      notice: 'Energy label',
      where: 'Listing',
      country: 'All',
    },
    {
      id: 'row-3',
      notice: 'Contact for reports',
      where: 'Footer',
      country: 'France',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideLegalFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RequiredNoticesPage);
    return api;
  }
});
