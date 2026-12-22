import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { AvatarGroup } from '../avatar-group/avatar-group';
import { Avatar } from './avatar';

describe(Avatar, () => {
  it('shows the first and last initial', async () => {
    const { getText } = mountAvatar({ name: 'Mira van der Holt' });

    await expect.poll(getText).toBe('MH');
  });

  it('falls back to initials when the picture fails', async () => {
    const { image, getText, getPicture } = mountAvatar({ name: 'Otis' });
    image.set('/gone.jpg');
    await expect.poll(getPicture).not.toBeNull();

    fireEvent.error(getPicture() as HTMLElement);

    await expect.poll(getText).toBe('O');
  });

  it('tries again with a new picture', async () => {
    const { image, getPicture } = mountAvatar({ name: 'Otis' });
    image.set('/gone.jpg');
    await expect.poll(getPicture).not.toBeNull();
    fireEvent.error(getPicture() as HTMLElement);
    await expect.poll(getPicture).toBeNull();

    image.set('/new.jpg');

    await expect.poll(() => getPicture()?.getAttribute('src')).toBe('/new.jpg');
  });

  it('is read as the name and the status', async () => {
    mountAvatar({ name: 'Otis', statusLabel: 'Online' });

    expect(
      await screen.findByRole('img', { name: 'Otis, Online' }),
    ).toBeDefined();
  });
});

describe(AvatarGroup, () => {
  it('counts who is not shown', async () => {
    TestBed.createComponent(AvatarGroup, {
      bindings: [
        inputBinding('label', () => 'Bidders'),
        inputBinding('more', () => 4),
      ],
    });

    await expect
      .poll(() => screen.getByRole('group', { name: 'Bidders' }).textContent)
      .toContain('+4');
  });
});

function mountAvatar(options: { name: string; statusLabel?: string }) {
  const image = signal('');

  TestBed.createComponent(Avatar, {
    bindings: [
      inputBinding('name', () => options.name),
      inputBinding('statusLabel', () => options.statusLabel ?? ''),
      inputBinding('image', image),
    ],
  });

  return {
    image,
    getText: () => screen.getByRole('img').textContent,
    getPicture: () => document.querySelector('img'),
  };
}
