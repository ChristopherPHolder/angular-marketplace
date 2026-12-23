import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { ListingPictures } from './listing-pictures';

const SIZE = { width: 800, height: 600 };

describe(ListingPictures, () => {
  it('shows every picture with its own words', async () => {
    const listing = listingMother.build({
      pictures: [
        { ...SIZE, src: '/front.jpg', alt: 'From the front' },
        { ...SIZE, src: '/back.jpg', alt: 'From the back' },
      ],
    });
    TestBed.createComponent(ListingPictures, {
      bindings: [inputBinding('listing', () => listing)],
    });

    expect(
      (await screen.findAllByRole('img')).map((one) => one.getAttribute('alt')),
    ).toEqual(['From the front', 'From the back']);
  });
});
