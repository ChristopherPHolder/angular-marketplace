import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  MapSearchSeed,
  provideMapSearchFakes,
} from '@marketplace/search/map-search/testing';
import { LocationPickerOptions } from '../location-picker-options';
import { LocationPickerSettings } from '../location-picker-settings/location-picker-settings';
import { LocationPickerWidget } from '../location-picker-widget/location-picker-widget';

describe(LocationPickerWidget, () => {
  it('names the place beside the map', async () => {
    mountLocationPicker();

    expect(
      (await screen.findAllByText(addressMother.list(1)[0].city)).length,
    ).toBeGreaterThan(0);
  });

  it('marks on the map what somebody picks in the list', async () => {
    mountLocationPicker();
    const [place] = await within(await screen.findByRole('list')).findAllByRole(
      'button',
    );

    await userEvent.click(place);

    await expect.poll(() => place.getAttribute('aria-pressed')).toBe('true');
  });

  it('disappears when there is nothing to show', async () => {
    mountLocationPicker({ seed: { addresses: [] } });

    const words = await screen.findByText(
      'Save an address, and you can look from there',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLocationPicker({
      seed: { addresses: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Save an address, and you can look from there',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLocationPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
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

  function mountLocationPicker({
    seed = {
      addresses: addressMother.list(4, {
        coordinates: { latitude: 41.2, longitude: -30.4 },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MapSearchSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMapSearchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LocationPickerWidget);
    return repository;
  }

  function mountSettings(options: Partial<LocationPickerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<LocationPickerOptions>) => void>();
    TestBed.createComponent(LocationPickerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
