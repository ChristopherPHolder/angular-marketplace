import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { mediaAssetMother } from '@marketplace/entities/media-asset/testing';
import { screen } from '@testing-library/dom';
import { MediaAssetCard } from './media-asset-card/media-asset-card';
import { MediaAssetLabel } from './media-asset-label/media-asset-label';
import { MediaAssetSkeleton } from './media-asset-skeleton/media-asset-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a file', () => {
  it('shows a card with a link to it', async () => {
    mount(MediaAssetCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Processing').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(MediaAssetLabel);

    expect(await screen.findByText('Processing')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(MediaAssetSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading files');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const mediaAsset = mediaAssetMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'processing' },

    uploadedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('mediaAsset', () => mediaAsset)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
