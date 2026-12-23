import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { addressTitle } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  DeliveryPointsSeed,
  provideDeliveryPointsFakes,
} from '@marketplace/procurement/delivery-points/testing';
import { DeliveryPointUsagePage } from '../delivery-point-usage-page/delivery-point-usage-page';

describe(DeliveryPointUsagePage, () => {
  it('shows the newest', async () => {
    openPage({ addresses: [addressMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          addressTitle(addressMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ addresses: [] });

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
      (await screen.findAllByText(addressTitle(addressMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Delivery points/ })
      ).getAttribute('href'),
    ).toBe('/wheels/procurement/delivery-points');
  });

  function openPage(seed: DeliveryPointsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryPointsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AddressRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DeliveryPointUsagePage);
    return fake;
  }
});
