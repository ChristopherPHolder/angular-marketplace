import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { auctionSaleTitle } from '@marketplace/entities/auction-sale/model';
import {
  auctionSaleMother,
  provideAuctionSaleRepositoryFake,
  AuctionSaleRepositoryFake,
} from '@marketplace/entities/auction-sale/testing';
import { consignmentTitle } from '@marketplace/entities/consignment/model';
import {
  consignmentMother,
  provideConsignmentRepositoryFake,
  ConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  lotMother,
  provideLotRepositoryFake,
  LotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { bidderTitle } from '@marketplace/entities/bidder/model';
import {
  bidderMother,
  provideBidderRepositoryFake,
  BidderRepositoryFake,
} from '@marketplace/entities/bidder/testing';
import { bidTitle } from '@marketplace/entities/bid/model';
import {
  bidMother,
  provideBidRepositoryFake,
  BidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  liveShowMother,
  provideLiveShowRepositoryFake,
  LiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { venueTitle } from '@marketplace/entities/venue/model';
import {
  venueMother,
  provideVenueRepositoryFake,
  VenueRepositoryFake,
} from '@marketplace/entities/venue/testing';
import { venueEventTitle } from '@marketplace/entities/venue-event/model';
import {
  venueEventMother,
  provideVenueEventRepositoryFake,
  VenueEventRepositoryFake,
} from '@marketplace/entities/venue-event/testing';
import { seasonTitle } from '@marketplace/entities/season/model';
import {
  seasonMother,
  provideSeasonRepositoryFake,
  SeasonRepositoryFake,
} from '@marketplace/entities/season/testing';
import { ticketTitle } from '@marketplace/entities/ticket/model';
import {
  ticketMother,
  provideTicketRepositoryFake,
  TicketRepositoryFake,
} from '@marketplace/entities/ticket/testing';
import { planTitle } from '@marketplace/entities/plan/model';
import {
  planMother,
  providePlanRepositoryFake,
  PlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { routes } from './routes';

describe('routes of records/auctions', () => {
  it('list auction-sales and open one of them', async () => {
    const one = auctionSaleMother.build();
    const harness = await openMarket(provideAuctionSaleRepositoryFake());
    TestBed.inject(AuctionSaleRepositoryFake).setAuctionSales([one]);

    await harness.navigateByUrl('/auction-sales');
    expect(
      (await screen.findAllByText(auctionSaleTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/auction-sales/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: auctionSaleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list consignments and open one of them', async () => {
    const one = consignmentMother.build();
    const harness = await openMarket(provideConsignmentRepositoryFake());
    TestBed.inject(ConsignmentRepositoryFake).setConsignments([one]);

    await harness.navigateByUrl('/consignments');
    expect(
      (await screen.findAllByText(consignmentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/consignments/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: consignmentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list lots and open one of them', async () => {
    const one = lotMother.build();
    const harness = await openMarket(provideLotRepositoryFake());
    TestBed.inject(LotRepositoryFake).setLots([one]);

    await harness.navigateByUrl('/lots');
    expect((await screen.findAllByText(lotTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/lots/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (await screen.findAllByRole('heading', { level: 1, name: lotTitle(one) }))
        .length,
    ).toBeGreaterThan(0);
  });

  it('list bidders and open one of them', async () => {
    const one = bidderMother.build();
    const harness = await openMarket(provideBidderRepositoryFake());
    TestBed.inject(BidderRepositoryFake).setBidders([one]);

    await harness.navigateByUrl('/bidders');
    expect(
      (await screen.findAllByText(bidderTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/bidders/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: bidderTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list bids and open one of them', async () => {
    const one = bidMother.build();
    const harness = await openMarket(provideBidRepositoryFake());
    TestBed.inject(BidRepositoryFake).setBids([one]);

    await harness.navigateByUrl('/bids');
    expect((await screen.findAllByText(bidTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/bids/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (await screen.findAllByRole('heading', { level: 1, name: bidTitle(one) }))
        .length,
    ).toBeGreaterThan(0);
  });

  it('list live-shows and open one of them', async () => {
    const one = liveShowMother.build();
    const harness = await openMarket(provideLiveShowRepositoryFake());
    TestBed.inject(LiveShowRepositoryFake).setLiveShows([one]);

    await harness.navigateByUrl('/live-shows');
    expect(
      (await screen.findAllByText(liveShowTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/live-shows/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: liveShowTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list venues and open one of them', async () => {
    const one = venueMother.build();
    const harness = await openMarket(provideVenueRepositoryFake());
    TestBed.inject(VenueRepositoryFake).setVenues([one]);

    await harness.navigateByUrl('/venues');
    expect(
      (await screen.findAllByText(venueTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/venues/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: venueTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list venue-events and open one of them', async () => {
    const one = venueEventMother.build();
    const harness = await openMarket(provideVenueEventRepositoryFake());
    TestBed.inject(VenueEventRepositoryFake).setVenueEvents([one]);

    await harness.navigateByUrl('/venue-events');
    expect(
      (await screen.findAllByText(venueEventTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/venue-events/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: venueEventTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list seasons and open one of them', async () => {
    const one = seasonMother.build();
    const harness = await openMarket(provideSeasonRepositoryFake());
    TestBed.inject(SeasonRepositoryFake).setSeasons([one]);

    await harness.navigateByUrl('/seasons');
    expect(
      (await screen.findAllByText(seasonTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/seasons/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: seasonTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list tickets and open one of them', async () => {
    const one = ticketMother.build();
    const harness = await openMarket(provideTicketRepositoryFake());
    TestBed.inject(TicketRepositoryFake).setTickets([one]);

    await harness.navigateByUrl('/tickets');
    expect(
      (await screen.findAllByText(ticketTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/tickets/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: ticketTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list plans and open one of them', async () => {
    const one = planMother.build();
    const harness = await openMarket(providePlanRepositoryFake());
    TestBed.inject(PlanRepositoryFake).setPlans([one]);

    await harness.navigateByUrl('/plans');
    expect((await screen.findAllByText(planTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/plans/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: planTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.auctions.view',
          'records.auctions.manage',
        ),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
