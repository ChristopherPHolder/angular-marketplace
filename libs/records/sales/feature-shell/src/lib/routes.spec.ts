import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { offerTitle } from '@marketplace/entities/offer/model';
import {
  offerMother,
  provideOfferRepositoryFake,
  OfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  orderMother,
  provideOrderRepositoryFake,
  OrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  bookingMother,
  provideBookingRepositoryFake,
  BookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  quoteMother,
  provideQuoteRepositoryFake,
  QuoteRepositoryFake,
} from '@marketplace/entities/quote/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  invoiceMother,
  provideInvoiceRepositoryFake,
  InvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  claimMother,
  provideClaimRepositoryFake,
  ClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  promotionMother,
  providePromotionRepositoryFake,
  PromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { subscriptionTitle } from '@marketplace/entities/subscription/model';
import {
  subscriptionMother,
  provideSubscriptionRepositoryFake,
  SubscriptionRepositoryFake,
} from '@marketplace/entities/subscription/testing';
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  contractMother,
  provideContractRepositoryFake,
  ContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { priceListTitle } from '@marketplace/entities/price-list/model';
import {
  priceListMother,
  providePriceListRepositoryFake,
  PriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  rateCardMother,
  provideRateCardRepositoryFake,
  RateCardRepositoryFake,
} from '@marketplace/entities/rate-card/testing';
import { routes } from './routes';

describe('routes of records/sales', () => {
  it('list offers and open one of them', async () => {
    const one = offerMother.build();
    const harness = await openMarket(provideOfferRepositoryFake());
    TestBed.inject(OfferRepositoryFake).setOffers([one]);

    await harness.navigateByUrl('/offers');
    expect(
      (await screen.findAllByText(offerTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/offers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: offerTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list orders and open one of them', async () => {
    const one = orderMother.build();
    const harness = await openMarket(provideOrderRepositoryFake());
    TestBed.inject(OrderRepositoryFake).setOrders([one]);

    await harness.navigateByUrl('/orders');
    expect(
      (await screen.findAllByText(orderTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/orders/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: orderTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list bookings and open one of them', async () => {
    const one = bookingMother.build();
    const harness = await openMarket(provideBookingRepositoryFake());
    TestBed.inject(BookingRepositoryFake).setBookings([one]);

    await harness.navigateByUrl('/bookings');
    expect(
      (await screen.findAllByText(bookingTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/bookings/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: bookingTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list quotes and open one of them', async () => {
    const one = quoteMother.build();
    const harness = await openMarket(provideQuoteRepositoryFake());
    TestBed.inject(QuoteRepositoryFake).setQuotes([one]);

    await harness.navigateByUrl('/quotes');
    expect(
      (await screen.findAllByText(quoteTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/quotes/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: quoteTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list invoices and open one of them', async () => {
    const one = invoiceMother.build();
    const harness = await openMarket(provideInvoiceRepositoryFake());
    TestBed.inject(InvoiceRepositoryFake).setInvoices([one]);

    await harness.navigateByUrl('/invoices');
    expect(
      (await screen.findAllByText(invoiceTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/invoices/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: invoiceTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list claims and open one of them', async () => {
    const one = claimMother.build();
    const harness = await openMarket(provideClaimRepositoryFake());
    TestBed.inject(ClaimRepositoryFake).setClaims([one]);

    await harness.navigateByUrl('/claims');
    expect(
      (await screen.findAllByText(claimTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/claims/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: claimTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list promotions and open one of them', async () => {
    const one = promotionMother.build();
    const harness = await openMarket(providePromotionRepositoryFake());
    TestBed.inject(PromotionRepositoryFake).setPromotions([one]);

    await harness.navigateByUrl('/promotions');
    expect(
      (await screen.findAllByText(promotionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/promotions/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: promotionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list subscriptions and open one of them', async () => {
    const one = subscriptionMother.build();
    const harness = await openMarket(provideSubscriptionRepositoryFake());
    TestBed.inject(SubscriptionRepositoryFake).setSubscriptions([one]);

    await harness.navigateByUrl('/subscriptions');
    expect(
      (await screen.findAllByText(subscriptionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/subscriptions/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: subscriptionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list contracts and open one of them', async () => {
    const one = contractMother.build();
    const harness = await openMarket(provideContractRepositoryFake());
    TestBed.inject(ContractRepositoryFake).setContracts([one]);

    await harness.navigateByUrl('/contracts');
    expect(
      (await screen.findAllByText(contractTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/contracts/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: contractTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list price-lists and open one of them', async () => {
    const one = priceListMother.build();
    const harness = await openMarket(providePriceListRepositoryFake());
    TestBed.inject(PriceListRepositoryFake).setPriceLists([one]);

    await harness.navigateByUrl('/price-lists');
    expect(
      (await screen.findAllByText(priceListTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/price-lists/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: priceListTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list rate-cards and open one of them', async () => {
    const one = rateCardMother.build();
    const harness = await openMarket(provideRateCardRepositoryFake());
    TestBed.inject(RateCardRepositoryFake).setRateCards([one]);

    await harness.navigateByUrl('/rate-cards');
    expect(
      (await screen.findAllByText(rateCardTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/rate-cards/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: rateCardTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('records.sales.view', 'records.sales.manage'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
