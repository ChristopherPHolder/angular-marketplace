import { Component, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { Image } from './image';

describe(Image, () => {
  it('loads a picture only when it comes near the screen', async () => {
    mountImage();

    const image = await screen.findByRole('img', { name: 'Blue kayak' });

    expect(image.getAttribute('loading')).toBe('lazy');
    expect(image.getAttribute('src')).toBe('/kayak.jpg');
  });

  it('loads the most important picture at once', async () => {
    mountImage({ priority: true });

    const image = await screen.findByRole('img', { name: 'Blue kayak' });

    expect(image.getAttribute('loading')).toBe('eager');
    expect(image.getAttribute('fetchpriority')).toBe('high');
  });

  it('keeps the description when the picture is broken', async () => {
    const { failed } = mountImage();
    const image = await screen.findByRole('img', { name: 'Blue kayak' });

    fireEvent.error(image);

    await expect.poll(() => image.isConnected).toBe(false);
    expect(screen.getByRole('img', { name: 'Blue kayak' })).toBeTruthy();
    expect(failed).toHaveBeenCalledOnce();
  });

  it('tries again when it gets another picture', async () => {
    const { src } = mountImage();
    fireEvent.error(await screen.findByRole('img', { name: 'Blue kayak' }));

    src.set('/kayak-2.jpg');

    await expect
      .poll(() => screen.getByRole('img').getAttribute('src'))
      .toBe('/kayak-2.jpg');
  });

  it('shows what is given instead of a missing picture', async () => {
    TestBed.createComponent(ListingWithoutPicture);

    expect(await screen.findByText('No photo yet')).toBeTruthy();
  });
});

@Component({
  imports: [Image],
  template: `<ds-image [src]="undefined" alt="">No photo yet</ds-image>`,
})
class ListingWithoutPicture {}

function mountImage({ priority = false } = {}) {
  const src = signal('/kayak.jpg');
  const failed = vi.fn();
  TestBed.createComponent(Image, {
    bindings: [
      inputBinding('src', src),
      inputBinding('alt', () => 'Blue kayak'),
      inputBinding('priority', () => priority),
      outputBinding('failed', failed),
    ],
  });
  return { src, failed };
}
