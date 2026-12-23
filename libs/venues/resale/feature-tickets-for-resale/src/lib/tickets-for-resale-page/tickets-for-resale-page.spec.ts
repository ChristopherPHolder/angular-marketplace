import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ticketTitle } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import {
  ResaleSeed,
  provideResaleFakes,
} from '@marketplace/venues/resale/testing';
import { TicketsForResalePage } from '../tickets-for-resale-page/tickets-for-resale-page';

describe(TicketsForResalePage, () => {
  it('shows what there is', async () => {
    const tickets = ticketMother.list(3, {});
    await openPage({ tickets });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Tickets for resale',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(ticketTitle(tickets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ tickets: ticketMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const tickets = ticketMother.list(1, {});
    await openPage({ tickets }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(TicketRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(ticketTitle(tickets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = ticketMother.list(2);
    await openPage(
      {
        tickets: [
          { ...first, status: 'reserved' },
          { ...second, status: 'valid' },
        ],
      },
      '?status=valid',
    );

    expect(
      (await screen.findAllByText(ticketTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(ticketTitle(first))).toEqual([]);
  });

  async function openPage(seed: ResaleSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideResaleFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: TicketsForResalePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TicketRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
