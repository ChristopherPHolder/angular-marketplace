import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSupportAccessFakes } from '@marketplace/operations/support-access/testing';
import { AccessLogPage } from '../access-log-page/access-log-page';
import { AccessLogRow } from '../read-access-log';

describe(AccessLogPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Noor Vale' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Milo Brandt' });

    await userEvent.type(screen.getByRole('searchbox'), 'Noor Vale');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Milo Brandt' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Noor Vale' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Milo Brandt' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Milo Brandt' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/operations/support-access/access-log';
  const ROWS: readonly AccessLogRow[] = [
    {
      id: 'row-1',
      who: 'Milo Brandt',
      whoseAccount: 'Ada Field',
      when: '2026-03-08',
      why: 'Case C-2041',
    },
    {
      id: 'row-2',
      who: 'Noor Vale',
      whoseAccount: 'Studio Orrin',
      when: '2026-03-05',
      why: 'Payout missing',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSupportAccessFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(AccessLogPage);
    return api;
  }
});
