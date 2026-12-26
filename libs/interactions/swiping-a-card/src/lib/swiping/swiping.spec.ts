import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { SwipeAction, SwipingChoice } from '../swiping-a-card';
import { Swiping } from './swiping';

describe(Swiping, () => {
  it('says what a swipe means here', async () => {
    const { swiped } = await mountCard('save-or-skip');

    swipe({ from: 200, to: 320 });
    swipe({ from: 200, to: 80 });

    expect(swiped.mock.calls).toEqual([['save'], ['skip']]);
  });

  it('turns images around for people who read from the right', async () => {
    const { swiped } = await mountCard('next-image');
    getCard().style.direction = 'rtl';

    swipe({ from: 200, to: 320 });

    expect(swiped.mock.calls).toEqual([['next-image']]);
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

  it('says how far the finger is until it lets go', async () => {
    await mountCard('show-actions');

    touch('pointerdown', 200);
    touch('pointermove', 170);
    await expect
      .poll(() => screen.queryByText('Moved by: -30'))
      .toBeInstanceOf(HTMLElement);

    touch('pointercancel', 170);
    await expect
      .poll(() => screen.queryByText('Moved by: 0'))
      .toBeInstanceOf(HTMLElement);
  });

  it('has buttons for everyone who can not swipe', async () => {
    await mountCard('save-or-skip');

    expect(
      screen.getAllByRole('button').map((button) => button.textContent),
    ).toEqual(['skip', 'save']);
  });

  it('stays out of the way when the market chose nothing', async () => {
    const { swiped, clicked } = await mountCard('nothing');

    swipe({ from: 200, to: 80 });
    tapLink();

    expect(swiped).not.toHaveBeenCalled();
    expect(clicked).toHaveBeenCalledOnce();
  });

  const getCard = () => screen.getByRole('article');
  const tapLink = () =>
    screen
      .getByRole('link')
      .dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
      );

  function touch(type: string, clientX: number) {
    getCard().dispatchEvent(
      new PointerEvent(type, {
        clientX,
        pointerId: 1,
        pointerType: 'touch',
        isPrimary: true,
      }),
    );
  }

  function swipe({ from, to }: { from: number; to: number }) {
    touch('pointerdown', from);
    touch('pointermove', to);
    touch('pointerup', to);
  }

  async function mountCard(choice: SwipingChoice) {
    const swiped = vi.fn<(action: SwipeAction) => void>();
    const clicked = vi.fn();
    TestBed.createComponent(Card, {
      bindings: [
        inputBinding('choice', () => choice),
        outputBinding('swiped', swiped),
        outputBinding('clicked', clicked),
      ],
    });
    await screen.findByText(`On swiping: ${choice}`);
    return { swiped, clicked };
  }
});

@Component({
  selector: 'interaction-card',
  imports: [Swiping],
  template: `<article
    [interactionSwiping]="choice()"
    #swiping="interactionSwiping"
    (swiped)="swiped.emit($event)"
  >
    <a href="#oak-table" (click)="clicked.emit()">Oak table</a>
    <p>On swiping: {{ choice() }}</p>
    <p>Moved by: {{ swiping.offset() }}</p>
    @for (action of swiping.buttons(); track action) {
      <button type="button" (click)="swiped.emit(action)">{{ action }}</button>
    }
  </article>`,
})
class Card {
  readonly choice = input.required<SwipingChoice>();
  readonly swiped = output<SwipeAction>();
  readonly clicked = output();
}
