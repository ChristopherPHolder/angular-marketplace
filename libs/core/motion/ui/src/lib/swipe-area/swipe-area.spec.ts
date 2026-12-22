import { Component, output, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { SwipeArea } from './swipe-area';

describe(SwipeArea, () => {
  it('tells which way a finger went', () => {
    const { swipe, swiped } = mountGallery();

    swipe({ x: -90, y: 5 });
    swipe({ x: 90, y: 5 });

    expect(swiped.mock.calls).toEqual([['left'], ['right']]);
  });

  it('leaves the other direction to the page', () => {
    const { swipe, swiped } = mountGallery();

    swipe({ x: 10, y: 200 });
    swipe({ x: 90, y: 0 });

    expect(swiped.mock.calls).toEqual([['right']]);
  });

  it('forgets a swipe that turned into scrolling', () => {
    const { area, swiped } = mountGallery();

    fireEvent.pointerDown(area, finger({ x: 0, y: 0 }));
    fireEvent.pointerCancel(area, finger({ x: -90, y: 0 }));
    fireEvent.pointerUp(area, finger({ x: -90, y: 0 }));

    expect(swiped).not.toHaveBeenCalled();
  });

  function finger({ x, y }: { x: number; y: number }) {
    return {
      clientX: x,
      clientY: y,
      pointerId: 1,
      pointerType: 'touch',
      isPrimary: true,
    };
  }

  function mountGallery() {
    const swiped = vi.fn<(direction: string) => void>();
    TestBed.createComponent(Gallery, {
      bindings: [outputBinding('swiped', swiped)],
    });
    const area = screen.getByRole('region');
    return {
      area,
      swiped,
      swipe: (to: { x: number; y: number }) => {
        fireEvent.pointerDown(area, finger({ x: 0, y: 0 }));
        fireEvent.pointerMove(area, finger(to));
        fireEvent.pointerUp(area, finger(to));
      },
    };
  }
});

@Component({
  selector: 'core-gallery',
  imports: [SwipeArea],
  template: `<section
    aria-label="Pictures"
    coreSwipeArea
    (swipeLeft)="swiped.emit('left')"
    (swipeRight)="swiped.emit('right')"
    (swipeDown)="swiped.emit('down')"
  ></section>`,
})
class Gallery {
  readonly swiped = output<string>();
}
