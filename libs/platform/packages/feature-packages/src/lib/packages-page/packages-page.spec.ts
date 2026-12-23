import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { providePackagesFakes } from '@marketplace/platform/packages/testing';
import { PackagesPage } from '../packages-page/packages-page';
import { PackagesRow } from '../read-packages';

describe(PackagesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Starter' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Growth' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Starter' });

    await userEvent.type(screen.getByRole('searchbox'), 'Growth');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Starter' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Growth' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Markets' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Starter', 'Growth', 'Enterprise']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Starter' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Starter' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Starter' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Starter' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/platform/packages/packages';
  const ROWS: readonly PackagesRow[] = [
    {
      id: 'row-1',
      answerPackage: 'Starter',
      markets: 1,
      listings: 5000,
      perMonth: 290,
    },
    {
      id: 'row-2',
      answerPackage: 'Growth',
      markets: 5,
      listings: 100000,
      perMonth: 1200,
    },
    {
      id: 'row-3',
      answerPackage: 'Enterprise',
      markets: 50,
      listings: 5000000,
      perMonth: 6500,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        providePackagesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(PackagesPage);
    return api;
  }
});
