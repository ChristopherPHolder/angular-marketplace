import { ApplicationRef, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { emptyBlock } from '@marketplace/core/editor/util';
import { PageSketch } from './page-sketch';

describe(PageSketch, () => {
  it('draws columns beside each other, and hides from screen readers', async () => {
    const { nativeElement } = TestBed.createComponent(PageSketch, {
      bindings: [
        inputBinding('blocks', () => [
          {
            ...emptyBlock('section', 'b1'),
            arrangement: 'columns',
            ground: 'soft',
          },
          emptyBlock('picture', 'b2'),
          emptyBlock('divider', 'b3'),
          emptyBlock('heading', 'b4'),
          emptyBlock('text', 'b5'),
        ]),
      ],
    });
    await TestBed.inject(ApplicationRef).whenStable();
    const sketch: HTMLElement = nativeElement;

    expect(sketch.getAttribute('aria-hidden')).toBe('true');
    expect(sketch.querySelectorAll('.section.soft')).toHaveLength(1);
    expect(
      [...sketch.querySelectorAll('.part')].map((part) =>
        [...part.children].map(({ className }) => className),
      ),
    ).toEqual([['picture'], ['heading', 'lines']]);
  });
});
