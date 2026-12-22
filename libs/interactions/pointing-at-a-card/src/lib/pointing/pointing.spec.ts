import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fakeMediaQueries } from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PointingChoice } from '../pointing-at-a-card';
import { VideoWhilePointing } from '../video-while-pointing/video-while-pointing';
import { Pointing } from './pointing';

describe(Pointing, () => {
  it('lifts the card under a mouse', async () => {
    await mountCard('lift');

    await userEvent.hover(getCard());
    await expect.poll(() => getCard().style.translate).toBe('0 -4px');

    await userEvent.unhover(getCard());
    await expect.poll(() => getCard().style.translate).toBe('');
  });

  it('reacts to the keyboard for as long as it stays in the card', async () => {
    await mountCard('second-image');

    await userEvent.tab();
    await expect.poll(readEffect).toBe('second-image');

    await userEvent.tab();
    expect(getButton('Compare')).toBe(document.activeElement);
    await expect.poll(readEffect).toBe('second-image');

    await userEvent.tab();
    await expect.poll(readEffect).toBe('nothing');
  });

  it('goes away with escape', async () => {
    await mountCard('show-buttons');
    await userEvent.tab();
    await expect.poll(readEffect).toBe('show-buttons');

    await userEvent.keyboard('{Escape}');

    await expect.poll(readEffect).toBe('nothing');
  });

  it('tells CSS beforehand that there are buttons to show', async () => {
    await mountCard('show-buttons');

    getCard().dispatchEvent(
      new PointerEvent('pointerenter', { pointerType: 'touch' }),
    );

    expect({ ...getCard().dataset }).toEqual({ onPointing: 'show-buttons' });
  });
});

describe(VideoWhilePointing, () => {
  it('plays only for a mouse that stays', async () => {
    const { user, readVideo } = await mountCardWithVideo();

    await user.hover(getCard());
    await vi.advanceTimersByTimeAsync(200);
    expect(readVideo()).toEqual([]);

    await vi.advanceTimersByTimeAsync(200);
    expect(readVideo()).toEqual(['play']);

    await user.unhover(getCard());
    await vi.advanceTimersByTimeAsync(50);
    expect(readVideo()).toEqual(['play', 'pause']);
  });

  it('stays still for people who want less movement', async () => {
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { user, readVideo } = await mountCardWithVideo();

    await user.hover(getCard());
    await vi.advanceTimersByTimeAsync(500);

    expect(readEffect()).toBe('play-video');
    expect(readVideo()).toEqual([]);
  });

  async function mountCardWithVideo() {
    vi.useFakeTimers();
    // jsdom can't play videos, so this keeps what it was asked to do.
    const asked: string[] = [];
    const { play, pause } = HTMLMediaElement.prototype;
    Object.assign(HTMLMediaElement.prototype, {
      play: async () => void asked.push('play'),
      pause: () => void asked.push('pause'),
    });
    onTestFinished(() => {
      vi.useRealTimers();
      Object.assign(HTMLMediaElement.prototype, { play, pause });
    });
    TestBed.createComponent(Card, {
      bindings: [inputBinding('choice', () => 'play-video')],
    });
    await vi.advanceTimersByTimeAsync(50);
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, readVideo: () => asked };
  }
});

const getCard = () => screen.getByRole('article');
const getButton = (name: string) => screen.getByRole('button', { name });
const readEffect = () => screen.getByRole('status').textContent;

async function mountCard(choice: PointingChoice) {
  TestBed.createComponent(Card, {
    bindings: [inputBinding('choice', () => choice)],
  });
  await screen.findByText('nothing');
}

@Component({
  selector: 'interaction-card',
  imports: [Pointing, VideoWhilePointing],
  template: `<article
    [interactionPointing]="choice()"
    #pointing="interactionPointing"
  >
    <video interactionVideoWhilePointing></video>
    <output>{{ pointing.effect() }}</output>
    <button type="button">Save</button>
    <button type="button">Compare</button>
  </article>`,
})
class Card {
  readonly choice = input.required<PointingChoice>();
}
