import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideAuditFakes } from '@marketplace/operations/audit/testing';
import { AuditLogPage } from '../audit-log-page/audit-log-page';
import { AuditLogRow } from '../read-audit-log';

describe(AuditLogPage, () => {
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

  const PATH = 'markets/wheels/settings/operations/audit/audit-log';
  const ROWS: readonly AuditLogRow[] = [
    {
      id: 'row-1',
      who: 'Ada Field',
      did: 'Published version 14',
      toWhat: 'Wheels',
      when: '2026-03-08',
    },
    {
      id: 'row-2',
      who: 'Milo Brandt',
      did: 'Gave the role Finance',
      toWhat: 'Noor Vale',
      when: '2026-03-06',
    },
    {
      id: 'row-3',
      who: 'Noor Vale',
      did: 'Refunded 84 euros',
      toWhat: 'Order A-10587',
      when: '2026-03-05',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideAuditFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(AuditLogPage);
    return api;
  }
});
