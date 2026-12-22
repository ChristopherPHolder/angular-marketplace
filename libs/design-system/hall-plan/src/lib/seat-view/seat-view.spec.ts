import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { SeatViewPicture } from './seat-view';

const HALL: HallPlan = {
  width: 10,
  depth: 12,
  parts: [
    {
      kind: 'rows',
      id: 'A',
      name: 'Hall',
      at: { x: 5, y: 6 },
      rows: [{ name: '1', seats: 4 }],
    },
  ],
  landmarks: [
    {
      id: 'stage',
      kind: 'stage',
      at: { x: 5, y: 2 },
      outline: [
        { x: -3, y: -1 },
        { x: 3, y: -1 },
        { x: 3, y: 1 },
        { x: -3, y: 1 },
      ],
    },
  ],
};

describe(SeatViewPicture, () => {
  it('has a picture for a seat', async () => {
    mountView(HALL);

    await expect(
      screen.findByRole('img', { name: 'From row 1, seat 2' }),
    ).resolves.toBeTruthy();
  });

  it('shows nothing where there is no stage', async () => {
    const host = mountView({ ...HALL, landmarks: [] });

    await expect.poll(() => host.getAttribute('ng-version')).toBeTruthy();
    expect(screen.queryByRole('img')).toBeNull();
  });

  function mountView(plan: HallPlan): HTMLElement {
    return TestBed.createComponent(SeatViewPicture, {
      bindings: [
        inputBinding('plan', () => plan),
        inputBinding('placeId', () => 'A/1/2'),
        inputBinding('label', () => 'From row 1, seat 2'),
      ],
    }).nativeElement;
  }
});
