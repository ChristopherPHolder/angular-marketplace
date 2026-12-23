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
import { addressTitle } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import { provideDeliveryPointsFakes } from '@marketplace/procurement/delivery-points/testing';
import { DeliveryPointPage } from '../delivery-point-page/delivery-point-page';

describe(DeliveryPointPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(addressTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(addressTitle(ONE));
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
      (await screen.findAllByText(addressTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  const ONE = addressMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryPointsFakes({ addresses: [ONE] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(AddressRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DeliveryPointPage);
    return fake;
  }
});
