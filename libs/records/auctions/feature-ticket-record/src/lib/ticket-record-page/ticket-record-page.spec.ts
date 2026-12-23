import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ticketTitle } from '@marketplace/entities/ticket/model';
import {
  ticketMother,
  provideTicketRepositoryFake,
  TicketRepositoryFake,
} from '@marketplace/entities/ticket/testing';
import { TicketRecordPage } from './ticket-record-page';

describe(TicketRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = ticketMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTicketRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(TicketRepositoryFake).setTickets([one]);
    TestBed.createComponent(TicketRecordPage);

    expect(
      (await screen.findAllByText(ticketTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
