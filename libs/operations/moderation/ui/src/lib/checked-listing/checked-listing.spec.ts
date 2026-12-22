import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  HOUSE_RULES_DEFAULTS,
  hintsFor,
} from '@marketplace/operations/moderation/util';
import { CheckedListing } from './checked-listing';

describe(CheckedListing, () => {
  it('marks what the rules found, and changes nothing else', async () => {
    const description = 'Like new.\nWrite to ada@example.org, no  replicas!';
    mountListing({ title: 'Comet 3', description });

    const found = await screen.findAllByText(/ada@example\.org|replicas/);

    expect(found.map((one) => [one.tagName, one.title])).toEqual([
      ['MARK', 'Leads people away: ada@example.org'],
      ['MARK', '“replicas”: Copies of a brand'],
    ]);
    expect(found[0].closest('p')?.textContent?.trim()).toBe(description);
  });

  it('says so when there is nothing to read', async () => {
    mountListing({ description: undefined });

    await expect(
      screen.findByText('They wrote nothing.'),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  it('answers what this market asks about such a thing', async () => {
    mountListing({ type: 'sneaker', attributes: { size: 42 } });

    const size = await screen.findByText('Size');

    expect(size.closest('div')?.textContent).toContain('42');
  });

  function mountListing(changes: Parameters<typeof listingMother.build>[0]) {
    const listing = listingMother.build(changes);
    TestBed.configureTestingModule({
      providers: [
        provideFieldRegistryFake(),
        provideMarket({
          market: 'wheels',
          catalog: {
            sneaker: {
              label: 'Sneaker',
              attributes: [{ name: 'size', label: 'Size', type: 'number' }],
            },
          },
        }),
      ],
    });
    TestBed.createComponent(CheckedListing, {
      bindings: [
        inputBinding('listing', () => listing),
        inputBinding('hints', () => hintsFor(listing, HOUSE_RULES_DEFAULTS)),
      ],
    });
  }
});
