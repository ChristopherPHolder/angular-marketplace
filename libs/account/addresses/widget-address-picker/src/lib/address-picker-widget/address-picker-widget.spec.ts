import { Component, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AddressesSeed,
  provideAddressesFakes,
} from '@marketplace/account/addresses/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import { AddressPickerOptions } from '../address-picker-options';
import { AddressPickerSettings } from '../address-picker-settings/address-picker-settings';
import { AddressPickerWidget } from '../address-picker-widget/address-picker-widget';

const addresses = [
  addressMother.build({
    id: 'demo:1',
    userId: 'demo:1',
    label: 'Home',
    recipient: 'Ada Field',
    street: '3 Ferry Quay',
    postalCode: '30150',
    city: 'Port Alder',
    phone: undefined,
  }),
  addressMother.build({
    id: 'demo:2',
    userId: 'demo:1',
    label: 'Work',
    preferred: false,
  }),
];

describe(AddressPickerWidget, () => {
  it('fills the chosen one into the form of the checkout', async () => {
    const { delivery } = mountAddressPicker();

    await userEvent.click(await screen.findByRole('radio', { name: /Home/ }));

    expect(delivery.flow.answers()).toEqual({
      fullName: 'Ada Field',
      streetNumber: '3 Ferry Quay',
      postalCode: '30150',
      city: 'Port Alder',
      phone: '',
    });
  });

  it('is there only while the form asks for an address', async () => {
    const { delivery } = mountAddressPicker();
    await screen.findByRole('radio', { name: /Home/ });

    delivery.flow.next({});

    await expect.poll(() => screen.queryByRole('radio')).toBeNull();
  });

  it('takes no room when there is nothing to choose', async () => {
    const { element } = mountAddressPicker({ seed: { addresses: [] } });

    await expect.poll(() => element.textContent.trim()).toBe('');
    expect(element.children).toHaveLength(0);
  });

  it('can be tried again when loading failed', async () => {
    const { repository } = mountAddressPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByRole('radio', { name: /Home/ })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountAddressPicker({
    seed = { addresses },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AddressesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAddressesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    const { componentInstance: delivery } = TestBed.createComponent(Delivery);
    const { nativeElement: element } =
      TestBed.createComponent<AddressPickerWidget>(AddressPickerWidget);
    return { element: element as HTMLElement, repository, delivery };
  }

  function mountSettings(options: Partial<AddressPickerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AddressPickerOptions>) => void>();
    TestBed.createComponent(AddressPickerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

/** Somewhere on the page is a form that asks where to send it, and then more. */
@Component({ template: '' })
class Delivery {
  readonly flow = injectFormFlow('purchase/checkout/checkout', [
    {
      name: 'Address',
      schema: {
        fields: [
          { name: 'streetNumber', label: 'Street and number', type: 'text' },
        ],
      },
    },
    { name: 'Payment', schema: { fields: [] } },
  ]);
}
