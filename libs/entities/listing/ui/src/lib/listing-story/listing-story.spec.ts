import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { ListingStory } from './listing-story';

describe(ListingStory, () => {
  it('has a heading only when there is something to tell', async () => {
    const { whenStable } = mountStory('');
    await whenStable();
    expect(screen.queryByRole('heading')).toBeNull();

    mountStory('Quiet, and close to the harbour.');
    expect(
      await screen.findByText('Quiet, and close to the harbour.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('heading', { name: 'Description' })).toBeInstanceOf(
      HTMLElement,
    );
  });
});

function mountStory(description: string) {
  TestBed.resetTestingModule().configureTestingModule({
    providers: [provideMarket({ market: 'orbit' })],
  });
  const listing = listingMother.build({ description });
  const fixture = TestBed.createComponent(ListingStory, {
    bindings: [inputBinding('listing', () => listing)],
  });
  return { whenStable: () => fixture.whenStable() };
}
