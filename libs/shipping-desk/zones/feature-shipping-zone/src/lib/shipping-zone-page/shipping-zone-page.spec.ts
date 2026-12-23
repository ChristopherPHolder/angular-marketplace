import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  DeliveryAreaStatus,
  deliveryAreaTitle,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
} from '@marketplace/entities/delivery-area/testing';
import { provideZonesFakes } from '@marketplace/shipping-desk/zones/testing';
import { ShippingZonePage } from '../shipping-zone-page/shipping-zone-page';

describe(ShippingZonePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(deliveryAreaTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(deliveryAreaTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(deliveryAreaTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'active' });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    await expect
      .poll(() => fake.getDeliveryAreas())
      .toMatchObject([{ status: 'paused' }]);
  });

  const ONE = deliveryAreaMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: DeliveryAreaStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideZonesFakes({ deliveryAreas: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(DeliveryAreaRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ShippingZonePage);
    return fake;
  }
});
