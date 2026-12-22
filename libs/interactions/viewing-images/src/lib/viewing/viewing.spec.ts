import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Magnifier } from '../magnifier/magnifier';
import { ViewedPicture } from '../viewed-picture/viewed-picture';
import { ViewingChoice } from '../viewing-images';
import { Viewing } from './viewing';

describe(Viewing, () => {
  it('enlarges the part under the mouse', async () => {
    await mountPicture('zoom-on-hover');

    point('pointermove', { clientX: 50, clientY: 150, pointerType: 'mouse' });
    await expect.poll(readPicture).toEqual(['scale(2.5)', '25% 75%']);

    point('pointerleave', { pointerType: 'mouse' });
    await expect.poll(readPicture).toEqual(['', '']);
  });

  it('shows a magnifier over the picture instead', async () => {
    await mountPicture('magnifier');
    expect(getMagnifier().style.display).toBe('none');

    point('pointermove', { clientX: 50, clientY: 150, pointerType: 'mouse' });

    await expect.poll(() => getMagnifier().style.left).toBe('25%');
    // The point at 125, 375 of a picture that is 500 wide, in the middle.
    expect(getMagnifier().style.backgroundPosition).toBe('-45px -295px');
    expect(readPicture()).toEqual(['', '']);
  });

  it('enlarges with two fingers, which can not hover', async () => {
    await mountPicture('magnifier');

    point('pointerdown', { pointerId: 1, clientX: 80 });
    point('pointerdown', { pointerId: 2, clientX: 120 });
    point('pointermove', { pointerId: 2, clientX: 160 });

    await expect.poll(readPicture).toEqual(['scale(2)', '50% 50%']);
    expect(getMagnifier().style.display).toBe('none');
  });

  it('closes when pulled down far enough', async () => {
    const { closed } = await mountPicture('swipe-down-to-close');

    pullDown(40);
    expect(closed).not.toHaveBeenCalled();

    pullDown(140);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('does all of it with the keyboard', async () => {
    const { opened, closed } = await mountPicture('lightbox');
    await userEvent.tab();

    await userEvent.keyboard('+{ArrowRight}');
    await expect.poll(readPicture).toEqual(['scale(1.5)', '60% 50%']);

    await userEvent.keyboard('{Escape}');
    await expect.poll(readPicture).toEqual(['', '']);
    expect(closed).not.toHaveBeenCalled();

    await userEvent.keyboard('{Enter}{Escape}');
    expect(opened).toHaveBeenCalledOnce();
    expect(closed).toHaveBeenCalledOnce();
  });

  it('opens the lightbox with a click', async () => {
    const { opened } = await mountPicture('lightbox');

    await userEvent.click(getPicture());

    expect(opened).toHaveBeenCalledOnce();
  });

  const getFrame = () => screen.getByRole('group', { name: 'Photo' });
  const getPicture = () => screen.getByRole('img', { name: 'Oak table' });
  const getMagnifier = () => screen.getByTestId('magnifier');
  const readPicture = () => [
    getPicture().style.transform,
    getPicture().style.transformOrigin,
  ];

  function point(type: string, init: PointerEventInit) {
    getFrame().dispatchEvent(
      new PointerEvent(type, { pointerType: 'touch', ...init }),
    );
  }

  function pullDown(distance: number) {
    point('pointerdown', { clientY: 100 });
    point('pointermove', { clientY: 100 + distance });
    point('pointerup', { clientY: 100 + distance });
  }

  async function mountPicture(choice: ViewingChoice) {
    const opened = vi.fn();
    const closed = vi.fn();
    TestBed.createComponent(Picture, {
      bindings: [
        inputBinding('choice', () => choice),
        outputBinding('opened', opened),
        outputBinding('closed', closed),
      ],
    });
    await expect.poll(() => getFrame().dataset['viewing']).toBe(choice);
    // jsdom has no layout, so say how large the frame is.
    getFrame().getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 200 }) as DOMRect;
    return { opened, closed };
  }
});

@Component({
  selector: 'interaction-picture',
  imports: [Magnifier, ViewedPicture, Viewing],
  template: `<div
    role="group"
    aria-label="Photo"
    tabindex="0"
    [interactionViewing]="choice()"
    (opened)="opened.emit()"
    (closed)="closed.emit()"
  >
    <img interactionViewedPicture alt="Oak table" />
    <span interactionMagnifier="/oak.jpg" data-testid="magnifier"></span>
  </div>`,
})
class Picture {
  readonly choice = input.required<ViewingChoice>();
  readonly opened = output();
  readonly closed = output();
}
