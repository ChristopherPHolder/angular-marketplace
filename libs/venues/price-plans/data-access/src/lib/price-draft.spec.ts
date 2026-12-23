import { TestBed } from '@angular/core/testing';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { PriceDraft } from './price-draft';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const EUROS = { amount: 50, currency: 'EUR' };

describe(PriceDraft, () => {
  it('adds up what a full house brings', () => {
    const draft = createDraft();

    draft.add('Tables', EUROS, ['T1', 'T2']);

    expect(draft.full()).toBe(800);
    expect(draft.withoutPrice()).toBe(144);
  });

  it('takes places away from the price they had', () => {
    const draft = createDraft();
    const all = draft.add('Tables', EUROS, ['T1', 'T2']);
    const best = draft.add('Best', EUROS, ['T1']);

    expect(draft.placesOf(all)).toHaveLength(8);
    expect(draft.placesOf(best)).toHaveLength(8);

    draft.give(['T1']);
    expect(draft.placesOf(best)).toEqual([]);
    expect(draft.withoutPrice()).toBe(152);
  });

  it('undoes a new price with its places in one step', () => {
    const draft = createDraft();
    draft.add('Tables', EUROS, ['T1']);

    draft.undo();

    expect(draft.zones()).toEqual([]);
    expect(draft.isChanged()).toBe(false);
  });

  it('can’t be saved while a price has no name', () => {
    const draft = createDraft();
    const id = draft.add('Tables', EUROS, ['T1']);
    expect(draft.canSave()).toBe(true);

    draft.change(id, { name: '' });

    expect(draft.canSave()).toBe(false);
  });

  function createDraft(): PriceDraft {
    TestBed.configureTestingModule({ providers: [PriceDraft] });
    const draft = TestBed.inject(PriceDraft);
    draft.start(venueEventMother.build({ zones: [] }), BANQUET);
    return draft;
  }
});
