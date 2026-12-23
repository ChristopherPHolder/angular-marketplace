import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  NAMED_LOOKS,
  Part,
  PictureEdit,
  PictureMark,
  UNTOUCHED,
} from '@marketplace/content/media/util';
import { PictureArtwork } from './picture-artwork';

const SIZE = { width: 400, height: 200 };

describe(PictureArtwork, () => {
  it('shows what is left of the picture', () => {
    const crop = { x: 0.5, y: 0, width: 0.5, height: 1 };

    expect(draw({ crop }).getAttribute('viewBox')).toBe('200 0 200 200');
    expect(
      draw({ crop }, { x: 0, y: 0, width: 1, height: 1 }).getAttribute(
        'viewBox',
      ),
    ).toBe('0 0 400 200');
  });

  it('only filters what has another look', () => {
    expect(draw({}).querySelector('filter')).toBeNull();
    expect(
      draw({ look: NAMED_LOOKS[1].look }).querySelector('feColorMatrix'),
    ).not.toBeNull();
  });

  it('has names of its own for its filters, as several are on a page', () => {
    const [one, other] = [1, 2].map(() =>
      draw({ look: NAMED_LOOKS[1].look })
        .querySelector('filter')
        ?.getAttribute('id'),
    );

    expect(one).not.toBe(other);
  });

  it('points an arrow at its tip', () => {
    const arrow = mark({ kind: 'arrow', tip: { x: 0, y: 1 } });

    const path = draw({ marks: [arrow] }).querySelector('path');

    expect(path?.getAttribute('d')).toMatch(/^M80 40L40 80M/);
  });

  it('never lets a text grow out of its part', () => {
    const [short, long] = ['Hi', 'A very long remark about this'].map((text) =>
      Number(
        draw({ marks: [mark({ kind: 'text', text })] })
          .querySelector('text')
          ?.getAttribute('font-size'),
      ),
    );

    expect(short).toBeLessThanOrEqual(40);
    expect(long).toBeLessThan(short / 4);
  });

  it('blurs what nobody should see, and only that', () => {
    const drawing = draw({ marks: [mark({ kind: 'hide' })] });

    expect(drawing.querySelector('clipPath rect')?.getAttribute('x')).toBe(
      '40',
    );
    expect(drawing.querySelectorAll('image')).toHaveLength(2);
  });

  const mark = (changes: Partial<PictureMark>): PictureMark => ({
    id: '1',
    kind: 'box',
    color: '#e11d48',
    x: 0.1,
    y: 0.2,
    width: 0.1,
    height: 0.2,
    ...changes,
  });

  function draw(edit: Partial<PictureEdit>, part?: Part): SVGSVGElement {
    const { nativeElement } = TestBed.createComponent(PictureArtwork, {
      bindings: [
        inputBinding('contentPictureArtwork', signal('/pier.jpg')),
        inputBinding('size', signal(SIZE)),
        inputBinding('edit', signal({ ...UNTOUCHED, ...edit })),
        inputBinding('part', signal(part)),
      ],
    });
    TestBed.tick();
    return nativeElement as SVGSVGElement;
  }
});
