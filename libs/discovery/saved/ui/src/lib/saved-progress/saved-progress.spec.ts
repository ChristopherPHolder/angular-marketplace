import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ListingStatus } from '@marketplace/entities/listing/model';
import { SavedProgress } from '../saved-progress/saved-progress';

describe(SavedProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountSavedProgress('review');

    expect(await screen.findByText('Draft')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('In review')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Live')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('says only what happened when it left the usual way', async () => {
    mountSavedProgress('paused');

    expect(await screen.findByText('Paused')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('In review')).toBeNull();
  });

  function mountSavedProgress(status: ListingStatus) {
    TestBed.createComponent(SavedProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
