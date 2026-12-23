import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { HandoverCheck } from '@marketplace/services/rentals/util';
import { SignedCheck } from './signed-check';

describe(SignedCheck, () => {
  it('keeps the words of what was seen', async () => {
    mountCheck([{ point: 'Outside', note: 'A scratch' }]);

    expect((await screen.findByRole('listitem')).textContent).toContain(
      'Outside: A scratch',
    );
  });

  it('says so when there was nothing', async () => {
    mountCheck([]);

    expect(await screen.findByText('Everything was fine.')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountCheck(marks: HandoverCheck['marks']) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(SignedCheck, {
      bindings: [
        inputBinding('check', () => ({
          at: '2026-03-10T14:00:00Z',
          marks,
          pictures: 3,
        })),
      ],
    });
  }
});
