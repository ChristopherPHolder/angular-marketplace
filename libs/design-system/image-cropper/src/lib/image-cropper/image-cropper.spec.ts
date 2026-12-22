import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Crop } from './crop';
import { ImageCropper } from './image-cropper';

describe(ImageCropper, () => {
  it('starts as large as the ratio allows', async () => {
    mountCropper();

    expect(await screen.findByText('0%, 25%, 100% × 50%')).toBeTruthy();
  });

  it('moves the frame with the arrow keys', async () => {
    const { crop } = mountCropper({ x: 0.2, y: 0.2, width: 0.5, height: 0.25 });
    (await screen.findByRole('button', { name: 'Move' })).focus();

    await userEvent.keyboard('{ArrowRight}{Shift>}{ArrowDown}{/Shift}');

    expect(crop()?.x).toBeCloseTo(0.21);
    expect(crop()?.y).toBeCloseTo(0.3);
  });

  it('resizes with the arrow keys and keeps the ratio', async () => {
    const { crop } = mountCropper({ x: 0, y: 0, width: 0.5, height: 0.25 });
    (await screen.findByRole('button', { name: 'Resize' })).focus();

    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');

    expect(crop()?.width).toBeCloseTo(0.6);
    expect(crop()?.height).toBeCloseTo(0.3);
  });

  it('follows a finger until it is lifted', async () => {
    const { crop } = mountCropper({ x: 0, y: 0, width: 0.5, height: 0.25 });
    const picture = await screen.findByRole('img', { name: 'Kayak' });
    // jsdom has no layout.
    picture.getBoundingClientRect = () => new DOMRect(0, 0, 200, 200);
    const frame = screen.getByRole('button', { name: 'Move' });

    fireEvent.pointerDown(frame, { button: 0, clientX: 10, clientY: 10 });
    fireEvent.pointerMove(frame, { clientX: 50, clientY: 30 });
    fireEvent.pointerUp(frame);
    fireEvent.pointerMove(frame, { clientX: 90, clientY: 90 });

    expect(crop()).toMatchObject({ x: 0.2, y: 0.1 });
  });
});

function mountCropper(start?: Crop) {
  const crop = signal(start);
  TestBed.createComponent(ImageCropper, {
    bindings: [
      inputBinding('src', () => '/kayak.jpg'),
      inputBinding('alt', () => 'Kayak'),
      inputBinding('ratio', () => 2),
      inputBinding('moveLabel', () => 'Move'),
      inputBinding('resizeLabel', () => 'Resize'),
      twoWayBinding('crop', crop),
    ],
  });
  return { crop };
}
