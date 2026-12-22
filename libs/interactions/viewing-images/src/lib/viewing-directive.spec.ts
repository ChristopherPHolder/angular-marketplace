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
import { ViewingChoice, choiceFor } from './viewing-images';
import { ViewingDirective } from './viewing-directive';

describe(choiceFor, () => {
  it('picks something the device can do', () => {
    expect(choiceFor('phone', 'magnifier')).toBe('pinch');
    expect(choiceFor('phone', 'lightbox')).toBe('lightbox');
    expect(choiceFor('desktop', 'pinch')).toBe('zoom-on-hover');
    expect(choiceFor('desktop', 'swipe-down-to-close')).toBe('lightbox');
  });
});

describe(ViewingDirective, () => {
  it('enlarges the part under the mouse', async () => {
    await mountPicture('zoom-on-hover');

    point('pointermove', { clientX: 50, clientY: 150, pointerType: 'mouse' });
    await expect.poll(readZoom).toEqual(['2.5', '25%', '75%']);

    point('pointerleave', { pointerType: 'mouse' });
    await expect.poll(readZoom).toEqual(['1', '50%', '50%']);
  });

  it('enlarges with two fingers', async () => {
    await mountPicture('pinch', 'phone');

    point('pointerdown', { pointerId: 1, clientX: 80 });
    point('pointerdown', { pointerId: 2, clientX: 120 });
    point('pointermove', { pointerId: 2, clientX: 160 });

    await expect.poll(readZoom).toEqual(['2', '50%', '50%']);
  });

  it('closes when pulled down far enough', async () => {
    const { closed } = await mountPicture('swipe-down-to-close', 'phone');

    pullDown(40);
    expect(closed).not.toHaveBeenCalled();

    pullDown(140);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('does all of it with the keyboard', async () => {
    const { opened, closed } = await mountPicture('lightbox');
    await userEvent.tab();

    await userEvent.keyboard('+{ArrowRight}');
    await expect.poll(readZoom).toEqual(['1.5', '60%', '50%']);

    await userEvent.keyboard('{Escape}');
    await expect.poll(readZoom).toEqual(['1', '50%', '50%']);
    expect(closed).not.toHaveBeenCalled();

    await userEvent.keyboard('{Enter}{Escape}');
    expect(opened).toHaveBeenCalledOnce();
    expect(closed).toHaveBeenCalledOnce();
  });

  it('opens the lightbox with a click', async () => {
    const { opened } = await mountPicture('lightbox');

    await userEvent.click(getFrame());

    expect(opened).toHaveBeenCalledOnce();
  });

  const getFrame = () => screen.getByRole('group', { name: 'Oak table' });
  const readZoom = () =>
    ['--zoom', '--zoom-x', '--zoom-y'].map((name) =>
      getFrame().style.getPropertyValue(name),
    );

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

  async function mountPicture(
    choice: ViewingChoice,
    device: 'phone' | 'desktop' = 'desktop',
  ) {
    const opened = vi.fn();
    const closed = vi.fn();
    TestBed.createComponent(Picture, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('device', () => device),
        outputBinding('opened', opened),
        outputBinding('closed', closed),
      ],
    });
    await expect.poll(readZoom).toEqual(['1', '50%', '50%']);
    // jsdom has no layout, so say how large the frame is.
    getFrame().getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 200 }) as DOMRect;
    return { opened, closed };
  }
});

@Component({
  selector: 'interaction-picture',
  imports: [ViewingDirective],
  template: `<div
    role="group"
    aria-label="Oak table"
    tabindex="0"
    [interactionViewing]="choice()"
    [screen]="device()"
    (opened)="opened.emit()"
    (closed)="closed.emit()"
  ></div>`,
})
class Picture {
  readonly choice = input.required<ViewingChoice>();
  readonly device = input<'phone' | 'desktop'>('desktop');
  readonly opened = output();
  readonly closed = output();
}
