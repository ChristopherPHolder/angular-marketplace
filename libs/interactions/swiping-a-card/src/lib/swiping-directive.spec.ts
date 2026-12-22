import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { SwipeAction, SwipingChoice, actionOf, sideOf } from './swiping';
import { SwipingDirective } from './swiping-directive';

describe(sideOf, () => {
  it('ignores what is short and slow, or mostly up and down', () => {
    expect(sideOf(-80, 10, 500)).toBe('left');
    expect(sideOf(30, 0, 50)).toBe('right');
    expect(sideOf(30, 0, 500)).toBeUndefined();
    expect(sideOf(80, 200, 100)).toBeUndefined();
  });
});

describe(actionOf, () => {
  it('turns images around for people who read from the right', () => {
    expect(actionOf('next-image', 'left')).toBe('next-image');
    expect(actionOf('next-image', 'left', true)).toBe('previous-image');
    expect(actionOf('save-or-skip', 'right', true)).toBe('save');
  });
});

describe(SwipingDirective, () => {
  it('says what a swipe means here', async () => {
    const { swiped } = await mountCard('save-or-skip');

    swipe({ from: 200, to: 320 });
    swipe({ from: 200, to: 80 });

    expect(swiped.mock.calls).toEqual([['save'], ['skip']]);
  });

  it('does not open the card when a swipe ends on its link', async () => {
    const { clicked } = await mountCard('next-image');

    swipe({ from: 200, to: 80 });
    tapLink();
    expect(clicked).not.toHaveBeenCalled();

    swipe({ from: 200, to: 201 });
    tapLink();
    expect(clicked).toHaveBeenCalledOnce();
  });

  it('follows the finger and jumps back', async () => {
    await mountCard('show-actions');

    touch('pointerdown', 200);
    touch('pointermove', 170);
    await expect.poll(getOffset).toBe('-30px');

    touch('pointercancel', 170);
    await expect.poll(getOffset).toBe('');
  });

  it('leaves the mouse alone, and has buttons instead', async () => {
    const { swiped } = await mountCard('save-or-skip');

    swipe({ from: 200, to: 320, pointerType: 'mouse' });

    expect(swiped).not.toHaveBeenCalled();
    await expect
      .poll(() => screen.getAllByRole('button').map((it) => it.textContent))
      .toEqual(['skip', 'save']);
  });

  const getCard = () => screen.getByRole('article');
  const getOffset = () => getCard().style.getPropertyValue('--swipe');
  const tapLink = () =>
    screen
      .getByRole('link')
      .dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
      );

  function touch(type: string, clientX: number, pointerType = 'touch') {
    getCard().dispatchEvent(
      new PointerEvent(type, { clientX, pointerId: 1, pointerType }),
    );
  }

  function swipe({
    from,
    to,
    pointerType,
  }: {
    from: number;
    to: number;
    pointerType?: string;
  }) {
    touch('pointerdown', from, pointerType);
    touch('pointermove', to, pointerType);
    touch('pointerup', to, pointerType);
  }

  async function mountCard(choice: SwipingChoice) {
    const swiped = vi.fn();
    const clicked = vi.fn();
    TestBed.createComponent(Card, {
      bindings: [
        inputBinding('choice', () => choice),
        outputBinding('swiped', swiped),
        outputBinding('clicked', clicked),
      ],
    });
    await screen.findAllByRole('button');
    return { swiped, clicked };
  }
});

@Component({
  selector: 'interaction-card',
  imports: [SwipingDirective],
  template: `<article
    [interactionSwiping]="choice()"
    #swiping="interactionSwiping"
    (swiped)="swiped.emit($event)"
  >
    <a href="#oak-table" (click)="clicked.emit()">Oak table</a>
    @for (action of swiping.buttons(); track action) {
      <button type="button">{{ action }}</button>
    }
  </article>`,
})
class Card {
  readonly choice = input.required<SwipingChoice>();
  readonly swiped = output<SwipeAction>();
  readonly clicked = output();
}
