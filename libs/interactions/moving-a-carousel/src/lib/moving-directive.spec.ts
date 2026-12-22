import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { MovingChoice, choiceFor, controlsFor } from './moving-a-carousel';
import { Move, MovingDirective } from './moving-directive';

describe(controlsFor, () => {
  it('always leaves a way to move without dragging or a wheel', () => {
    expect(controlsFor('drag').arrows).toBe(true);
    expect(controlsFor('wheel').arrows).toBe(true);
  });

  it('can be paused, and does not move for people who want less movement', () => {
    expect(controlsFor('automatic')).toMatchObject({
      autoplay: 6000,
      pauseButton: true,
    });
    expect(controlsFor('automatic', true)).toMatchObject({
      autoplay: 0,
      dots: true,
    });
  });
});

describe(choiceFor, () => {
  it('shows dots on a phone, which has no wheel', () => {
    expect(choiceFor('phone', 'wheel')).toBe('dots');
    expect(choiceFor('desktop', 'wheel')).toBe('wheel');
  });
});

describe(MovingDirective, () => {
  it('moves on after dragging far enough, without opening the slide', async () => {
    const { moved, clicked } = await mountCarousel('drag');

    drag({ from: 300, to: 200 });
    clickSlide();
    expect(moved.mock.calls).toEqual([['next']]);
    expect(clicked).not.toHaveBeenCalled();

    drag({ from: 300, to: 303 });
    clickSlide();
    expect(moved).toHaveBeenCalledOnce();
    expect(clicked).toHaveBeenCalledOnce();
  });

  it('moves once for one turn of the wheel', async () => {
    const { moved } = await mountCarousel('wheel');

    const first = turnWheel(120);
    turnWheel(80);

    expect(first.defaultPrevented).toBe(true);
    expect(moved.mock.calls).toEqual([['next']]);
  });

  it('gives the wheel back to the page after the last slide', async () => {
    const { moved, atEnd } = await mountCarousel('wheel');
    atEnd.set(true);
    await screen.findByText('The end');

    expect(turnWheel(120).defaultPrevented).toBe(false);
    expect(moved).not.toHaveBeenCalled();
  });

  const getSlides = () => screen.getByRole('group');
  const clickSlide = () =>
    screen
      .getByRole('link')
      .dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
      );

  function drag({ from, to }: { from: number; to: number }) {
    const send = (type: string, clientX: number) =>
      getSlides().dispatchEvent(
        new PointerEvent(type, { clientX, pointerType: 'mouse' }),
      );
    send('pointerdown', from);
    send('pointermove', to);
    send('pointerup', to);
  }

  function turnWheel(deltaY: number) {
    const event = new WheelEvent('wheel', { deltaY, cancelable: true });
    getSlides().dispatchEvent(event);
    return event;
  }

  async function mountCarousel(choice: MovingChoice) {
    const atEnd = signal(false);
    const moved = vi.fn<(move: Move) => void>();
    const clicked = vi.fn();
    TestBed.createComponent(Carousel, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('atEnd', atEnd),
        outputBinding('moved', moved),
        outputBinding('clicked', clicked),
      ],
    });
    await screen.findByText('With arrows');
    return { atEnd, moved, clicked };
  }
});

@Component({
  selector: 'interaction-carousel',
  imports: [MovingDirective],
  template: `<div
      role="group"
      [interactionMoving]="choice()"
      [atEnd]="atEnd()"
      #moving="interactionMoving"
      (moved)="moved.emit($event)"
    >
      <a href="#oak-table" (click)="clicked.emit()">Oak table</a>
    </div>
    @if (moving.controls().arrows) {
      <p>With arrows</p>
    }
    @if (atEnd()) {
      <p>The end</p>
    }`,
})
class Carousel {
  readonly choice = input.required<MovingChoice>();
  readonly atEnd = input(false);
  readonly moved = output<Move>();
  readonly clicked = output();
}
