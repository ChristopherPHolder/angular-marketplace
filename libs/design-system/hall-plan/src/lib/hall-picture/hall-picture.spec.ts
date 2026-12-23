import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { HallPicture } from './hall-picture';

const HALL: HallPlan = {
  width: 32,
  depth: 20,
  parts: [],
  landmarks: [
    createLandmark('stage', 'Stage', 10, 4),
    createLandmark('screen', 'Screen', 6, 0.5),
    createLandmark('bar', 'Bar', 1, 5),
  ],
};

describe(HallPicture, () => {
  it('only names the stage, nobody could read the rest', async () => {
    const picture = await openPicture(HALL);

    within(picture).getByText('Stage');
    expect(within(picture).queryByText('Screen')).toBeNull();
    expect(within(picture).queryByText('Bar')).toBeNull();
  });

  it('writes no wider than the stage is', async () => {
    const picture = await openPicture({
      ...HALL,
      landmarks: [createLandmark('stage', 'The long stage', 7, 4)],
    });

    const { fontSize } = within(picture).getByText('The long stage').style;
    expect(parseFloat(fontSize) * 'The long stage'.length).toBeLessThan(11);
  });

  function openPicture(plan: HallPlan) {
    TestBed.createComponent(HallPicture, {
      bindings: [
        inputBinding('plan', () => plan),
        inputBinding('label', () => 'Kiln Stage'),
      ],
    });
    return screen.findByRole('img', { name: 'Kiln Stage' });
  }
});

function createLandmark(
  kind: HallPlan['landmarks'][number]['kind'],
  name: string,
  width: number,
  depth: number,
): HallPlan['landmarks'][number] {
  const [x, y] = [width / 2, depth / 2];
  return {
    id: kind,
    kind,
    name,
    at: { x: 16, y: 5 },
    outline: [
      { x: -x, y: -y },
      { x, y: -y },
      { x, y },
      { x: -x, y },
    ],
  };
}
