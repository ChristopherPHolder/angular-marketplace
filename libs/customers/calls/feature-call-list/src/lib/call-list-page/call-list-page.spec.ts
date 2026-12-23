import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideCallsFakes } from '@marketplace/customers/calls/testing';
import { CallListPage } from '../call-list-page/call-list-page';
import { CallListRow } from '../read-call-list';

describe(CallListPage, () => {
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

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Ada Field: Done' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', done: true }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/customers/calls/call-list';
  const ROWS: readonly CallListRow[] = [
    {
      id: 'row-1',
      customer: 'Ada Field',
      phone: '+00 555 0101',
      why: 'Delivery was late',
      bestTime: 'Morning',
      done: false,
    },
    {
      id: 'row-2',
      customer: 'Milo Brandt',
      phone: '+00 555 0144',
      why: 'Offer for a second desk',
      bestTime: 'Afternoon',
      done: false,
    },
    {
      id: 'row-3',
      customer: 'Noor Vale',
      phone: '+00 555 0162',
      why: 'Thank you for the review',
      bestTime: 'Evening',
      done: true,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideCallsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CallListPage);
    return api;
  }
});
