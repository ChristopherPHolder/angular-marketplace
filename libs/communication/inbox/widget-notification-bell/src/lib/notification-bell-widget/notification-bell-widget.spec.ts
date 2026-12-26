import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideInboxFakes } from '@marketplace/communication/inbox/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { NotificationBellWidget } from './notification-bell-widget';

describe(NotificationBellWidget, () => {
  it('counts what somebody hasn’t seen, until they open what it is about', async () => {
    const [offer, order] = [
      'purchase/offers/offer/demo:7',
      'orders/history/order/demo:8',
    ].map((link, index) => ({
      ...notificationMother.build(),
      id: `demo:${index}`,
      status: 'unread' as const,
      recipientId: 'demo:1',
      link,
    }));
    TestBed.configureTestingModule({
      providers: [
        provideInboxFakes([offer, order]),
        provideWidget({}),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(NotificationBellWidget);
    expect(
      await screen.findByRole('link', { name: /2 waiting/ }),
    ).toBeInstanceOf(HTMLElement);

    await TestBed.inject(Router).navigateByUrl(`/wheels/${offer.link}?from=x`);

    expect(
      await screen.findByRole('link', { name: /1 waiting/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(NotificationRepositoryFake)
        .all()
        .map(({ status }) => status),
    ).toEqual(['read', 'unread']);
  });
});
