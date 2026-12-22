import { TestBed } from '@angular/core/testing';
import {
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { defineInteraction } from './interaction';
import { Interactions } from './interactions';

const openingAListing = defineInteraction({
  name: 'opening-a-listing',
  choices: ['go-to-the-page', 'side-panel', 'new-tab'],
  standard: 'go-to-the-page',
});

describe(Interactions, () => {
  it('uses what the market chose', () => {
    const interactions = createInteractions({
      interactions: { 'opening-a-listing': 'side-panel' },
    });

    expect(interactions.choice(openingAListing)).toBe('side-panel');
  });

  it('prefers what the page chose', () => {
    const interactions = createInteractions({
      interactions: { 'opening-a-listing': 'side-panel' },
      pages: {
        results: {
          template: 'table',
          slots: {},
          interactions: { 'opening-a-listing': 'new-tab' },
        },
      },
    });

    interactions.enter('results');

    expect(interactions.choice(openingAListing)).toBe('new-tab');
  });

  it('falls back when the market chose nothing', () => {
    expect(createInteractions({}).choice(openingAListing)).toBe(
      'go-to-the-page',
    );
  });

  it('falls back when the choice does not exist', () => {
    const interactions = createInteractions({
      interactions: { 'opening-a-listing': 'teleport' },
    });

    expect(interactions.choice(openingAListing)).toBe('go-to-the-page');
  });

  function createInteractions(layer: ConfigurationLayer) {
    TestBed.inject(MarketStore).use(mergeConfiguration(layer));
    return TestBed.inject(Interactions);
  }
});
