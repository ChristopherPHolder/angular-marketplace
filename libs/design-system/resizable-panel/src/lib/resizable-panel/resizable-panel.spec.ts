import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ResizablePanel } from './resizable-panel';

describe(ResizablePanel, () => {
  it('follows the pointer and reports the size once it is let go', async () => {
    const { findHandle, resizedSpy, width } = mountPanel();
    const target = await findHandle();
    const user = userEvent.setup();

    await user.pointer([
      { keys: '[MouseLeft>]', target, coords: { clientX: 300 } },
      { target, coords: { clientX: 350 } },
    ]);
    expect(width()).toBe(350);
    expect(resizedSpy).not.toHaveBeenCalled();
    await user.pointer('[/MouseLeft]');

    expect(resizedSpy).toHaveBeenCalledExactlyOnceWith(350);
  });

  it('stops at its limits', async () => {
    const { findHandle, width } = mountPanel();
    const target = await findHandle();

    await userEvent.pointer([
      { keys: '[MouseLeft>]', target, coords: { clientX: 300 } },
      { target, coords: { clientX: 900 } },
      { keys: '[/MouseLeft]' },
    ]);

    expect(width()).toBe(400);
  });

  it('resizes with the keyboard and says how wide it is', async () => {
    const { findHandle, width } = mountPanel();
    const handle = await findHandle();

    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}{Shift>}{ArrowLeft}{/Shift}');

    expect(width()).toBe(260);
    await expect.poll(() => handle.ariaValueNow).toBe('260');
  });

  it('grows the other way when its start is the edge to grab', async () => {
    const { edge, findHandle, width } = mountPanel();
    await findHandle();
    edge.set('start');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowLeft}');

    expect(width()).toBe(310);
  });
});

function mountPanel() {
  const width = signal(300);
  const edge = signal<'start' | 'end'>('end');
  const resizedSpy = vi.fn<(size: number) => void>();

  TestBed.createComponent(ResizablePanel, {
    bindings: [
      twoWayBinding('size', width),
      inputBinding('edge', edge),
      inputBinding('max', () => 400),
      inputBinding('label', () => 'Resize the filters'),
      outputBinding('resized', resizedSpy),
    ],
  });

  return {
    edge,
    resizedSpy,
    width,
    findHandle: () =>
      screen.findByRole('separator', { name: 'Resize the filters' }),
  };
}
