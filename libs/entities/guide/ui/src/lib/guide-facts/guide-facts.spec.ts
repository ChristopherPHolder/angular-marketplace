import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Guide } from '@marketplace/entities/guide/model';
import { guideMother } from '@marketplace/entities/guide/testing';
import { screen } from '@testing-library/dom';
import { GuideFacts } from './guide-facts';

describe(GuideFacts, () => {
  it('says when and where something happens', async () => {
    mountFacts({ startsAt: '2026-03-09T12:00:00Z', place: 'Harbour hall' });

    expect(await screen.findByText('Harbour hall')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Mar 9, 2026')).toBeInstanceOf(HTMLElement);
  });

  it('leaves that out of what is only to read', async () => {
    mountFacts({ minutes: 4, startsAt: undefined, place: undefined });

    expect(await screen.findByText('4 minutes')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Place')).toBeNull();
    expect(screen.queryByText('Starts')).toBeNull();
  });
});

function mountFacts(changes: Partial<Guide>) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'orbit' })],
  });
  const guide = guideMother.build({ publishedAt: undefined, ...changes });
  TestBed.createComponent(GuideFacts, {
    bindings: [inputBinding('guide', () => guide)],
  });
}
