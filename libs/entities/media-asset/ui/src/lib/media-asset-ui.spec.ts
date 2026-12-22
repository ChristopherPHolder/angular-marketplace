import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { mediaAssetMother } from '@marketplace/entities/media-asset/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MediaAssetCard } from './media-asset-card/media-asset-card';
import { MediaAssetHeader } from './media-asset-header/media-asset-header';
import { MediaAssetHoverCard } from './media-asset-hover-card/media-asset-hover-card';
import { MediaAssetLabel } from './media-asset-label/media-asset-label';
import { MediaAssetPicker } from './media-asset-picker/media-asset-picker';
import { MediaAssetRow } from './media-asset-row/media-asset-row';
import { MediaAssetSkeleton } from './media-asset-skeleton/media-asset-skeleton';
import { MediaAssetSummary } from './media-asset-summary/media-asset-summary';
import { MediaAssetTile } from './media-asset-tile/media-asset-tile';

import { provideRouter } from '@angular/router';

describe('the views of a file', () => {
  it('shows a card with a link to it', async () => {
    mount(MediaAssetCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Processing').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', MediaAssetRow],
    ['tile', MediaAssetTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(MediaAssetHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(MediaAssetLabel);

    expect(await screen.findByText('Processing')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(MediaAssetSummary);

    expect((await screen.findAllByText('Uploaded')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(MediaAssetHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const mediaAssets = [
      mediaAssetMother.build({
        id: 'demo:1',
        name: 'Comet',
        status: 'processing',
      }),
      mediaAssetMother.build({
        id: 'demo:2',
        name: 'Zephyr',
        status: 'processing',
      }),
    ];
    TestBed.createComponent(MediaAssetPicker, {
      bindings: [
        inputBinding('mediaAssets', () => mediaAssets),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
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
