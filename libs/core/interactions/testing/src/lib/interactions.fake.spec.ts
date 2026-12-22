import { TestBed } from '@angular/core/testing';
import {
  Interactions,
  defineInteraction,
} from '@marketplace/core/interactions/util';
import { InteractionsFake, provideInteractionsFake } from './interactions.fake';

const CONFIRMING = defineInteraction({
  name: 'confirming',
  choices: ['ask-first', 'undo-afterwards'],
  standard: 'ask-first',
});

describe(InteractionsFake, () => {
  it('answers with what the test chose, or else the standard', () => {
    TestBed.configureTestingModule({ providers: [provideInteractionsFake()] });
    const interactions = TestBed.inject(Interactions);
    expect(interactions.choice(CONFIRMING)).toBe('ask-first');

    TestBed.inject(InteractionsFake).choose(CONFIRMING, 'undo-afterwards');

    expect(interactions.choice(CONFIRMING)).toBe('undo-afterwards');
  });
});
