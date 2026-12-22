import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BidStatus } from '@marketplace/entities/bid/model';
import { AuctionsProgress } from '../auctions-progress/auctions-progress';

describe(AuctionsProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountAuctionsProgress('outbid');

    expect(await screen.findByText('Highest bid')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Outbid')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Lost')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it left the usual way', async () => {
    mountAuctionsProgress('won');

    expect(await screen.findByText('Won')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Outbid')).toBeNull();
  });

  function mountAuctionsProgress(status: BidStatus) {
    TestBed.createComponent(AuctionsProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
