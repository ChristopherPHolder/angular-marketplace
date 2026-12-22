import {
  inputBinding,
  outputBinding,
  signal,
  type Binding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Video } from './video';

describe(Video, () => {
  it('loads nothing before someone plays it', async () => {
    mountVideo();

    await screen.findByRole('button', { name: 'Play: Walking on gravel' });

    expect(getPlayer().getAttribute('preload')).toBe('none');
    expect(getPlayer().controls).toBe(false);
  });

  it('plays, and hands over to the controls of the browser', async () => {
    const { play, played } = mountVideo();

    await userEvent.click(await screen.findByRole('button'));

    expect(play).toHaveBeenCalledOnce();
    expect(played).toHaveBeenCalledOnce();
    await expect.poll(() => screen.queryByRole('button')).toBeNull();
    expect(getPlayer().controls).toBe(true);
    expect(document.activeElement).toBe(getPlayer());
  });

  it('starts over with another video', async () => {
    const { src } = mountVideo();
    await userEvent.click(await screen.findByRole('button'));
    await expect.poll(() => screen.queryByRole('button')).toBeNull();

    src.set('/other.mp4');

    await screen.findByRole('button', { name: 'Play: Walking on gravel' });
  });

  it('offers captions', async () => {
    mountVideo(
      inputBinding('captions', () => [
        { src: '/gravel.en.vtt', language: 'en', label: 'English' },
      ]),
    );

    await expect
      .poll(() => getPlayer().querySelector('track')?.getAttribute('srclang'))
      .toBe('en');
  });
});

function mountVideo(...bindings: Binding[]) {
  // jsdom has the element, but can't play anything.
  const play = vi
    .spyOn(HTMLMediaElement.prototype, 'play')
    .mockResolvedValue(undefined);
  onTestFinished(() => play.mockRestore());
  const src = signal('/gravel.mp4');
  const played = vi.fn();
  TestBed.createComponent(Video, {
    bindings: [
      inputBinding('src', src),
      inputBinding('label', () => 'Walking on gravel'),
      inputBinding('playLabel', () => 'Play'),
      inputBinding('poster', () => '/gravel.jpg'),
      outputBinding('played', played),
      ...bindings,
    ],
  });
  return { play, played, src };
}

function getPlayer() {
  return screen.getByLabelText<HTMLVideoElement>('Walking on gravel');
}
