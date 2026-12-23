import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ticketTitle } from '@marketplace/entities/ticket/model';
import {
  ticketMother,
  provideTicketRepositoryFake,
  TicketRepositoryFake,
} from '@marketplace/entities/ticket/testing';
import { TicketsPage } from './tickets-page';

describe(TicketsPage, () => {
  it('shows what there is', async () => {
    const one = ticketMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTicketRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(TicketRepositoryFake).setTickets([one]);
    TestBed.createComponent(TicketsPage);

    expect(
      (await screen.findAllByText(ticketTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
