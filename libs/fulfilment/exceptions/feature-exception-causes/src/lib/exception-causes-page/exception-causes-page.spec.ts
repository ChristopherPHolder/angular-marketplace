import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Order, orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  ExceptionsSeed,
  provideExceptionsFakes,
} from '@marketplace/fulfilment/exceptions/testing';
import { ExceptionCausesPage } from '../exception-causes-page/exception-causes-page';

describe(ExceptionCausesPage, () => {
  it('shows the newest', async () => {
    openPage({ orders: [orderMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          orderTitle(orderMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ orders: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(orderTitle(orderMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Order exceptions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/fulfilment/exceptions');
  });

  function openPage(seed: ExceptionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideExceptionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(OrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ExceptionCausesPage);
    return fake;
  }
});
