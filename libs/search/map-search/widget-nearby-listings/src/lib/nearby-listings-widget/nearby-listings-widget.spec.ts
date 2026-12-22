import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  MapSearchSeed,
  provideMapSearchFakes,
} from '@marketplace/search/map-search/testing';
import { NearbyListingsOptions } from '../nearby-listings-options';
import { NearbyListingsSettings } from '../nearby-listings-settings/nearby-listings-settings';
import { NearbyListingsWidget } from '../nearby-listings-widget/nearby-listings-widget';

describe(NearbyListingsWidget, () => {
  it('names the place beside the map', async () => {
    mountNearbyListings();

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  it('marks on the map what somebody picks in the list', async () => {
    mountNearbyListings();
    const [place] = await within(await screen.findByRole('list')).findAllByRole(
      'button',
    );

    await userEvent.click(place);

    await expect.poll(() => place.getAttribute('aria-pressed')).toBe('true');
  });

  it('disappears when there is nothing to show', async () => {
    mountNearbyListings({ seed: { listings: [] } });

    const words = await screen.findByText('There is nothing around here yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNearbyListings({
      seed: { listings: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is nothing around here yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNearbyListings({ refusal: 503 });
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

  function mountNearbyListings({
    seed = {
      listings: listingMother.list(4, { status: 'live', favorites: 7 }),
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
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NearbyListingsWidget);
    return repository;
  }

  function mountSettings(options: Partial<NearbyListingsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<NearbyListingsOptions>) => void>();
    TestBed.createComponent(NearbyListingsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
