import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import {
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/orders/history/testing';
import { BuyAgainWidget } from './buy-again-widget';

const [lamp, chair] = listingMother.list(2);

describe(BuyAgainWidget, () => {
  it('has what somebody bought, unless it is gone', async () => {
    mountWidget({
      orders: [
        orderMother.build({
          lines: [lamp, chair].map(({ id, title, price }) => ({
            listingId: id,
            title,
            quantity: 1,
            price,
          })),
        }),
      ],
      listings: [
        { ...lamp, title: 'Lamp', status: 'live' },
        { ...chair, title: 'Chair', status: 'sold' },
      ],
    });

    const link = await screen.findByRole('link', { name: 'Lamp' });
    expect(link.getAttribute('href')).toBe(
      `/wheels/listing/details/${lamp.id}`,
    );
    expect(screen.queryByRole('link', { name: 'Chair' })).toBeNull();
  });

  it('is not there for somebody who never bought anything', async () => {
    const host = mountWidget({ orders: [] });

    await TestBed.tick();
    expect(host.querySelector('[hidden]')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  function mountWidget(seed: HistorySeed): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({}),
        provideHistoryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const fixture = TestBed.createComponent(BuyAgainWidget);
    fixture.detectChanges();
    return fixture.nativeElement;
  }
});
