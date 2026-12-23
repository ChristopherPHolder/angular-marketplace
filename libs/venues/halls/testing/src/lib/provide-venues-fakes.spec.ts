import { TestBed } from '@angular/core/testing';
import { Permissions } from '@marketplace/core/permissions/util';
import { VenueRepository } from '@marketplace/entities/venue/data-access';
import { venueMother } from '@marketplace/entities/venue/testing';
import { VenuesSeed, provideVenuesFakes } from './provide-venues-fakes';

describe(provideVenuesFakes, () => {
  it('has the halls a test asks for', async () => {
    openHouse({ venues: [venueMother.build({ name: 'Kiln Stage' })] });

    const { items } = await TestBed.inject(VenueRepository).list({});

    expect(items.map(({ name }) => name)).toEqual(['Kiln Stage']);
  });

  it('lets the staff do everything, unless a test says otherwise', () => {
    openHouse({ permissions: ['venues.halls.view'] });

    expect(TestBed.inject(Permissions).can('venues.halls.view')).toBe(true);
    expect(TestBed.inject(Permissions).can('venues.halls.manage')).toBe(false);
  });

  function openHouse(seed: VenuesSeed): void {
    TestBed.configureTestingModule({ providers: [provideVenuesFakes(seed)] });
  }
});
