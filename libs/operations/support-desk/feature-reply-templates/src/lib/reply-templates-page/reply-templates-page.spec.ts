import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSupportDeskFakes } from '@marketplace/operations/support-desk/testing';
import { ReplyTemplatesRow } from '../read-reply-templates';
import { ReplyTemplatesPage } from '../reply-templates-page/reply-templates-page';

describe(ReplyTemplatesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Where is my order' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'How to return' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Where is my order' });

    await userEvent.type(screen.getByRole('searchbox'), 'How to return');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Where is my order' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'How to return' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Used' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['When is my payout', 'How to return', 'Where is my order']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Where is my order' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Where is my order' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Where is my order' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Where is my order' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/operations/support-desk/reply-templates';
  const ROWS: readonly ReplyTemplatesRow[] = [
    {
      id: 'row-1',
      name: 'Where is my order',
      topic: 'Orders',
      used: 812,
      changed: '2026-02-01',
    },
    {
      id: 'row-2',
      name: 'How to return',
      topic: 'Returns',
      used: 540,
      changed: '2026-01-14',
    },
    {
      id: 'row-3',
      name: 'When is my payout',
      topic: 'Payments',
      used: 233,
      changed: '2026-03-03',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSupportDeskFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(ReplyTemplatesPage);
    return api;
  }
});
