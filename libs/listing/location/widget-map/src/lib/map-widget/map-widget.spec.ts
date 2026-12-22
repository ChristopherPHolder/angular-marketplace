import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  LocationSeed,
  provideLocationFakes,
} from '@marketplace/listing/location/testing';
import { MapOptions } from '../map-options';
import { MapSettings } from '../map-settings/map-settings';
import { MapWidget } from '../map-widget/map-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'around-here': [
      'Central station | 1.2 | Trains every ten minutes',
      'Old market | 0.6 | Parking next to it',
      'Ring road | 3.4 | Exit 12',
    ],
  },
});

describe(MapWidget, () => {
  it.each(['full', 'compact', 'list-first', 'cards'])(
    'names the place as “%s”',
    async (design) => {
      mountMap({ design });

      expect(
        (await screen.findAllByText(listing.location.city)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('shows the map only when somebody wants it', async () => {
    mountMap({ design: 'compact' });
    const show = await screen.findByRole('button', { name: 'Show the map' });

    await userEvent.click(show);

    expect(
      await screen.findByRole('button', { name: 'Hide the map' }),
    ).toBeInstanceOf(HTMLElement);
    expect(show.getAttribute('aria-expanded')).toBe('true');
  });

  it('needs a page that is about one', async () => {
    mountMap({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMap({ refusal: 503 });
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

  function mountMap({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LocationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideLocationFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MapWidget);
    return repository;
  }

  function mountSettings(options: Partial<MapOptions>) {
    const optionsChange = vi.fn<(options: Partial<MapOptions>) => void>();
    TestBed.createComponent(MapSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
