import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Claim } from '@marketplace/entities/claim/model';
import { claimMother } from '@marketplace/entities/claim/testing';
import { ClaimTurn } from './claim-turn';

describe(ClaimTurn, () => {
  it('says until when the seller has to answer', async () => {
    mountTurn({
      status: 'waiting-for-seller',
      answerBy: '2100-03-05T12:00:00Z',
    });

    expect(await screen.findByText('Until March 5, 2100')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('has no last day once it is decided', async () => {
    mountTurn({ status: 'decided' });

    expect(await screen.findByText('It is decided.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText(/Until/)).toBeNull();
  });

  function mountTurn(changes: Partial<Claim>) {
    const claim = claimMother.build(changes);
    TestBed.createComponent(ClaimTurn, {
      bindings: [inputBinding('claim', () => claim)],
    });
  }
});
