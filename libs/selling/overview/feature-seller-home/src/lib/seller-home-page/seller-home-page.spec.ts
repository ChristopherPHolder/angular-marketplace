import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ActionsFake } from '@marketplace/core/actions/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideOverviewFakes } from '@marketplace/selling/overview/testing';
import { SellerHomePage } from './seller-home-page';

describe(SellerHomePage, () => {
  it('leads to what waits, with the right part already open', async () => {
    openHome([orderMother.build({ id: 'demo:1', status: 'paid' })]);

    const link = await screen.findByRole('link', { name: /Sales to pack/ });

    expect(link.getAttribute('href')).toContain('selling/sales?stage=to-pack');
  });

  it('says so when nothing waits', async () => {
    openHome([]);

    expect(await screen.findByText(/Nothing. Time for/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(await screen.findByText(/Your first sale/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('lets somebody act for another company', async () => {
    openHome([]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Switch company' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toMatchObject([
      { name: 'company.switch' },
    ]);
  });

  it('hears when somebody looks for something', async () => {
    openHome([]);

    TestBed.inject(Notifications).push({
      topic: 'wanted.posted',
      text: 'Somebody is looking for something you may have',
    });

    expect(
      await screen.findByRole('link', { name: /Somebody is looking/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openHome(orders: ReturnType<typeof orderMother.build>[]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOverviewFakes({ orders, listings: [] }),
      ],
    });
    TestBed.createComponent(SellerHomePage);
  }
});
