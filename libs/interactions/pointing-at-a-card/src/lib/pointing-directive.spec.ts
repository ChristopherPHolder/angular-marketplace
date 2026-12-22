import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fakeMediaQueries } from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PointingChoice, choiceFor } from './pointing';
import { PointingDirective } from './pointing-directive';

describe(choiceFor, () => {
  it('keeps the buttons on a phone and drops the rest', () => {
    expect(choiceFor('phone', 'show-buttons')).toBe('show-buttons');
    expect(choiceFor('phone', 'lift')).toBe('nothing');
    expect(choiceFor('desktop', 'lift')).toBe('lift');
  });
});

describe(PointingDirective, () => {
  it('reacts to a mouse', async () => {
    mountCard('lift');

    await userEvent.hover(getCard());
    await expect.poll(getEffect).toBe('lift');

    await userEvent.unhover(getCard());
    await expect.poll(getEffect).toBeUndefined();
  });

  it('reacts to the keyboard for as long as it stays in the card', async () => {
    mountCard('second-image');

    await userEvent.tab();
    await expect.poll(getEffect).toBe('second-image');

    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Compare' })).toBe(
      document.activeElement,
    );
    await expect.poll(getEffect).toBe('second-image');

    await userEvent.tab();
    await expect.poll(getEffect).toBeUndefined();
  });

  it('goes away with escape', async () => {
    mountCard('show-buttons');
    await userEvent.tab();
    await expect.poll(getEffect).toBe('show-buttons');

    await userEvent.keyboard('{Escape}');

    await expect.poll(getEffect).toBeUndefined();
  });

  it('starts a video only for a mouse that stays', async () => {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    mountCard('play-video');

    await user.hover(getCard());
    await vi.advanceTimersByTimeAsync(200);
    expect(getEffect()).toBeUndefined();

    await vi.advanceTimersByTimeAsync(200);
    expect(getEffect()).toBe('play-video');
  });

  it('always shows the buttons where nobody can point', async () => {
    onTestFinished(fakeMediaQueries('(hover: none)'));
    const { choice } = mountCard('show-buttons');
    await expect.poll(getEffect).toBe('show-buttons');

    choice.set('lift');
    await expect.poll(getEffect).toBeUndefined();
  });

  const getCard = () => screen.getByRole('article');
  const getEffect = () => getCard().dataset['pointing'];

  function mountCard(initial: PointingChoice) {
    const choice = signal(initial);
    TestBed.createComponent(Card, {
      bindings: [inputBinding('choice', choice)],
    });
    return { choice };
  }
});

@Component({
  selector: 'interaction-card',
  imports: [PointingDirective],
  template: `<article [interactionPointing]="choice()">
    <button type="button">Save</button>
    <button type="button">Compare</button>
  </article>`,
})
class Card {
  readonly choice = input.required<PointingChoice>();
}
