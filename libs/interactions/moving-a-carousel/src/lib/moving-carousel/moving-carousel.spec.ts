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
import { MovingChoice } from '../moving-a-carousel';
import { Move, MovingCarousel } from './moving-carousel';

describe(MovingCarousel, () => {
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
    // Not everyone has a wheel.
    expect(screen.getByText('With arrows')).toBeTruthy();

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

  it('can be paused when it moves by itself', async () => {
    await mountCarousel('automatic');

    expect(screen.getByRole('button', { name: 'Pause' })).toBeTruthy();
    expect(screen.queryByText('With arrows')).toBeNull();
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
    await screen.findByText(`Moves with ${choice}`);
    return { atEnd, moved, clicked };
  }
});

@Component({
  selector: 'interaction-carousel',
  imports: [MovingCarousel],
  template: `<div
      role="group"
      [interactionMoving]="choice()"
      [atEnd]="atEnd()"
      #moving="interactionMoving"
      (moved)="moved.emit($event)"
    >
      <a href="#oak-table" (click)="clicked.emit()">Oak table</a>
    </div>
    <p>Moves with {{ choice() }}</p>
    @if (moving.controls().arrows) {
      <p>With arrows</p>
    }
    @if (moving.controls().pauseButton) {
      <button type="button">Pause</button>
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
