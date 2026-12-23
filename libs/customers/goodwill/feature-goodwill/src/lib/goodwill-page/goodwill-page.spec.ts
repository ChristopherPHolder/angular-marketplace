import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideGoodwillFakes } from '@marketplace/customers/goodwill/testing';
import { GoodwillPage } from '../goodwill-page/goodwill-page';
import { GoodwillRow } from '../read-goodwill';

describe(GoodwillPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Field' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Ada Field' });

    await userEvent.type(screen.getByRole('searchbox'), 'Milo Brandt');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Ada Field' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Value' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Milo Brandt', 'Ada Field', 'Noor Vale']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Field' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Field' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Field' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Ada Field' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/customers/goodwill/goodwill';
  const ROWS: readonly GoodwillRow[] = [
    {
      id: 'row-1',
      customer: 'Ada Field',
      what: 'Voucher for a late parcel',
      value: 10,
      given: '2026-12-04',
      by: 'Noor Vale',
    },
    {
      id: 'row-2',
      customer: 'Milo Brandt',
      what: 'Free delivery',
      value: 8,
      given: '2026-12-11',
      by: 'Ada Field',
    },
    {
      id: 'row-3',
      customer: 'Noor Vale',
      what: 'Money back for a scratch',
      value: 25,
      given: '2026-12-19',
      by: 'Milo Brandt',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideGoodwillFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(GoodwillPage);
    return api;
  }
});
