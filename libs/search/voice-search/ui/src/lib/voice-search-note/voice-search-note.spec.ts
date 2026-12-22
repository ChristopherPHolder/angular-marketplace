import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { VoiceSearchNote } from '../voice-search-note/voice-search-note';

describe(VoiceSearchNote, () => {
  it('leads to more only when there is more', async () => {
    mountNote('');
    expect(await screen.findByText('Made up for this demo.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('stays in the market when it leads somewhere', async () => {
    mountNote('communication/help');

    expect(
      await screen.findByRole('link', { name: 'Read more' }),
    ).toHaveProperty('pathname', '/wheels/communication/help');
  });

  function mountNote(moreLink: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(VoiceSearchNote, {
      bindings: [
        inputBinding('text', () => 'Made up for this demo.'),
        inputBinding('moreLink', () => moreLink),
      ],
    });
  }
});
