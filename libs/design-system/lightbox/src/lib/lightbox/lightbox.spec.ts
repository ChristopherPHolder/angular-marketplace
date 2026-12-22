import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Lightbox } from './lightbox';

describe(Lightbox, () => {
  it('opens at the chosen picture', async () => {
    mountLightbox({ index: 1 });

    expect(await screen.findByRole('img', { name: 'Side' })).toBeTruthy();
    expect(screen.getByText('2 / 3')).toBeTruthy();
    expect(screen.getByText('Small scratch')).toBeTruthy();
  });

  it('goes through the pictures with the arrow keys', async () => {
    const { index } = mountLightbox();
    await screen.findByRole('img', { name: 'Front' });

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(index()).toBe(2);
    await userEvent.keyboard('{ArrowLeft}');

    expect(await screen.findByRole('img', { name: 'Side' })).toBeTruthy();
  });

  it('stops at the last picture', async () => {
    const { index } = mountLightbox({ index: 2 });
    const next = await screen.findByRole('button', { name: 'Next' });
    await expect.poll(() => next.getAttribute('aria-disabled')).toBe('true');

    await userEvent.click(next);

    expect(index()).toBe(2);
  });

  it('shows the last picture when asked for one that is gone', async () => {
    mountLightbox({ index: 9 });

    expect(await screen.findByRole('img', { name: 'Back' })).toBeTruthy();
  });

  it('closes with Escape', async () => {
    const { open } = mountLightbox();
    await screen.findByRole('dialog', { name: 'Photos' });

    await userEvent.keyboard('{Escape}');

    expect(open()).toBe(false);
  });
});

function mountLightbox({ index: start = 0 } = {}) {
  const open = signal(true);
  const index = signal(start);
  TestBed.createComponent(Lightbox, {
    bindings: [
      twoWayBinding('open', open),
      twoWayBinding('index', index),
      inputBinding('pictures', () => PICTURES),
      inputBinding('label', () => 'Photos'),
      inputBinding('closeLabel', () => 'Close'),
      inputBinding('previousLabel', () => 'Previous'),
      inputBinding('nextLabel', () => 'Next'),
    ],
  });
  return { open, index };
}

const PICTURES = [
  { src: '/front.jpg', alt: 'Front' },
  { src: '/side.jpg', alt: 'Side', caption: 'Small scratch' },
  { src: '/back.jpg', alt: 'Back' },
];
