import { HallPlan } from './hall-plan';
import { seatView } from './seat-view';

const row = (name: string, seats = 5) => ({ name, seats });
/** Ten wide, with a stage of six meters at the top. */
const HALL: HallPlan = {
  width: 10,
  depth: 20,
  parts: [
    {
      kind: 'rows',
      id: 'A',
      name: 'Hall',
      at: { x: 5, y: 5 },
      rows: [row('1'), row('2'), row('3')],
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

describe(seatView, () => {
  it('has the middle of the stage straight ahead', () => {
    expect(seatView(HALL, 'A/2/3')?.person?.x).toBeCloseTo(0);
  });

  it('shows a smaller stage from farther away', () => {
    expect(widthFrom('A/3/3')).toBeLessThan(widthFrom('A/1/3'));
  });

  it('only has heads of people in front', () => {
    expect(seatView(HALL, 'A/1/3')?.heads).toEqual([]);
    expect(seatView(HALL, 'A/3/3')?.heads.length).toBeGreaterThan(3);
  });

  it('draws what is near over what is far', () => {
    const view = seatView(HALL, 'A/3/3');

    expect(view?.surfaces.map(({ kind }) => kind)).toEqual([
      'back',
      'top',
      'front',
    ]);
    const sizes = view?.heads.map(({ size }) => size) ?? [];
    expect(sizes.at(-1)).toBeGreaterThan(sizes[0]);
  });

  it('looks down from a balcony', () => {
    const upstairs = seatView(
      {
        ...HALL,
        floors: ['Stalls', 'Balcony'],
        parts: HALL.parts.map((part) => ({ ...part, floor: 'Balcony' })),
      },
      'A/3/3',
    );

    expect(upstairs?.person?.foot).toBeGreaterThan(
      seatView(HALL, 'A/3/3')?.person?.foot ?? Infinity,
    );
  });

  it('has nothing to show without a stage or a seat', () => {
    expect(seatView({ ...HALL, landmarks: [] }, 'A/1/1')).toBeUndefined();
    expect(seatView(HALL, 'A/9/1')).toBeUndefined();
  });

  function widthFrom(placeId: string): number {
    const [back] = seatView(HALL, placeId)?.surfaces ?? [];
    return Math.abs(back.outline[1].x - back.outline[0].x);
  }
});
