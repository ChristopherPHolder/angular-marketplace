import type {
  HallLandmark,
  HallPart,
  HallPlan,
  HallRow,
  LandmarkKind,
  StandingPart,
} from '@marketplace/toolkit/hall-plan';

/** A rectangle around its middle. */
const box = (width: number, depth: number) => [
  { x: -width / 2, y: -depth / 2 },
  { x: width / 2, y: -depth / 2 },
  { x: width / 2, y: depth / 2 },
  { x: -width / 2, y: depth / 2 },
];
const landmark = (
  kind: LandmarkKind,
  name: string | undefined,
  x: number,
  y: number,
  width: number,
  depth: number,
  more: Partial<HallLandmark> = {},
): HallLandmark => ({
  id: `${kind}-${x}-${y}`,
  kind,
  at: { x, y },
  outline: box(width, depth),
  ...(name ? { name } : {}),
  ...more,
});
/** Rows that get longer towards the back. `special` marks seats of the last row. */
const rows = (
  count: number,
  seats: number,
  more: number,
  special: Partial<HallRow> = {},
  first = 1,
): readonly HallRow[] =>
  Array.from({ length: count }, (_, index) => ({
    name: String(first + index),
    seats: seats + index * more,
    ...(index === count - 1 ? special : {}),
  }));
const standing = (
  id: string,
  name: string,
  x: number,
  y: number,
  width: number,
  depth: number,
  capacity: number,
): StandingPart => ({
  id,
  name,
  kind: 'standing',
  at: { x, y },
  outline: box(width, depth),
  capacity,
});
const WHEELCHAIRS: Partial<HallRow> = {
  marks: [
    { seat: 1, mark: 'wheelchair' },
    { seat: 2, mark: 'companion' },
    { seat: 3, mark: 'wheelchair' },
    { seat: 4, mark: 'companion' },
  ],
};

/** Curved stalls around a stage, a balcony and room to stand in front. */
const CONCERT_HALL: HallPlan = {
  width: 32,
  depth: 30,
  floors: ['Ground floor', 'Balcony'],
  parts: [
    {
      ...standing('F', 'Front of stage', 16, 8, 12, 3.4, 60),
      floor: 'Ground floor',
    },
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 16, y: 11.5 },
      curve: 16,
      rows: rows(7, 14, 1, WHEELCHAIRS),
      floor: 'Ground floor',
    },
    {
      id: 'L',
      name: 'Side, left',
      kind: 'rows',
      at: { x: 5.5, y: 11 },
      angle: 32,
      rows: rows(4, 5, 1),
      floor: 'Ground floor',
    },
    {
      id: 'R',
      name: 'Side, right',
      kind: 'rows',
      at: { x: 26.5, y: 11 },
      angle: -32,
      rows: rows(4, 5, 1),
      floor: 'Ground floor',
    },
    {
      id: 'B',
      name: 'Balcony',
      kind: 'rows',
      at: { x: 16, y: 21 },
      curve: 26,
      floor: 'Balcony',
      rows: [
        { name: '1', seats: 20, aisles: [10] },
        { name: '2', seats: 22, aisles: [11] },
        {
          name: '3',
          seats: 22,
          aisles: [11],
          marks: [
            { seat: 1, mark: 'limited-view' },
            { seat: 11, mark: 'blocked' },
            { seat: 12, mark: 'blocked' },
            { seat: 22, mark: 'limited-view' },
          ],
        },
      ],
    },
  ],
  landmarks: [
    landmark('stage', 'Stage', 16, 3.2, 14, 5),
    landmark('entrance', 'North', 3, 28.5, 3, 1),
    landmark('entrance', 'South', 29, 28.5, 3, 1),
    landmark('bar', 'Bar', 16, 28.5, 7, 1.4, { floor: 'Ground floor' }),
  ],
};

/** Straight rows with an aisle, odd numbers on the left and even ones on the right. */
const THEATRE: HallPlan = {
  width: 24,
  depth: 24,
  parts: [
    {
      id: 'P',
      name: 'Left',
      kind: 'rows',
      at: { x: 7.2, y: 8 },
      rows: rows(9, 8, 0).map((row) => ({ ...row, first: 1, step: -2 })),
    },
    {
      id: 'Q',
      name: 'Right',
      kind: 'rows',
      at: { x: 16.8, y: 8 },
      rows: rows(9, 8, 0).map((row, index) => ({
        ...row,
        first: 2,
        step: 2,
        ...(index === 8
          ? {
              marks: [
                { seat: 14, mark: 'wheelchair' as const },
                { seat: 16, mark: 'companion' as const },
              ],
            }
          : {}),
      })),
    },
    {
      id: 'X',
      name: 'Box, left',
      kind: 'table',
      shape: 'long',
      seats: 4,
      at: { x: 1.8, y: 9 },
      angle: 90,
    },
    {
      id: 'Y',
      name: 'Box, right',
      kind: 'table',
      shape: 'long',
      seats: 4,
      at: { x: 22.2, y: 9 },
      angle: 90,
    },
  ],
  landmarks: [
    landmark('stage', 'Stage', 12, 3.4, 15, 5),
    landmark('entrance', undefined, 12, 23, 4, 1),
    landmark('stairs', undefined, 2, 20, 2, 4),
  ],
};

const block = (
  id: string,
  name: string,
  x: number,
  y: number,
  angle: number,
  seats: number,
): HallPart => ({
  id,
  name,
  kind: 'rows',
  at: { x, y },
  angle,
  rows: rows(5, seats, 0),
});
/** Blocks on every side. The stage is where one goal would be. */
const ARENA: HallPlan = {
  width: 56,
  depth: 44,
  parts: [
    standing('S', 'Inside', 28, 20, 20, 13, 150),
    block('A', 'Block A', 13, 15, 90, 13),
    block('B', 'Block B', 13, 25, 90, 13),
    block('C', 'Block C', 20, 31, 0, 14),
    block('D', 'Block D', 28, 31, 0, 12),
    block('E', 'Block E', 36, 31, 0, 14),
    block('G', 'Block G', 43, 25, -90, 13),
    block('H', 'Block H', 43, 15, -90, 13),
  ],
  landmarks: [
    landmark('stage', 'Stage', 28, 6, 22, 8),
    landmark('entrance', 'West', 2, 20, 1.4, 5),
    landmark('entrance', 'East', 54, 20, 1.4, 5),
    landmark('bar', 'Drinks', 28, 42, 12, 2),
  ],
};

const CONFERENCE: HallPlan = {
  width: 26,
  depth: 20,
  parts: [
    {
      id: 'M',
      name: 'Main hall',
      kind: 'rows',
      at: { x: 13, y: 7 },
      rowGap: 1,
      rows: rows(9, 20, 0, WHEELCHAIRS).map((row) => ({
        ...row,
        aisles: [10],
      })),
    },
  ],
  landmarks: [
    landmark('screen', 'Screen', 13, 1.5, 9, 0.5),
    landmark('stage', 'Stage', 13, 3.6, 11, 2.6),
    landmark('entrance', undefined, 24.6, 17, 1.2, 3),
    landmark('wall', undefined, 13, 18.6, 14, 0.3),
  ],
};

const OPEN_AIR: HallPlan = {
  width: 60,
  depth: 46,
  parts: [
    standing('M', 'Meadow', 30, 25, 44, 22, 320),
    standing('F', 'Front', 30, 11.6, 26, 3.6, 70),
    {
      id: 'W',
      name: 'Platform',
      kind: 'rows',
      at: { x: 30, y: 38.5 },
      seatGap: 1.4,
      rows: [
        {
          name: '1',
          seats: 12,
          marks: [1, 3, 5, 7, 9, 11].flatMap((seat) => [
            { seat, mark: 'wheelchair' as const },
            { seat: seat + 1, mark: 'companion' as const },
          ]),
        },
      ],
    },
  ],
  landmarks: [
    landmark('stage', 'Stage', 30, 5, 20, 8),
    landmark('entrance', 'Gate', 30, 45, 8, 1),
    landmark('bar', 'Food', 55, 26, 4, 14),
  ],
};

const DINNER: HallPlan = {
  width: 24,
  depth: 20,
  parts: Array.from({ length: 12 }, (_, index) => ({
    id: `T${index + 1}`,
    name: `Table ${index + 1}`,
    kind: 'table' as const,
    shape: 'round' as const,
    seats: 8,
    at: { x: 4.5 + (index % 4) * 5, y: 7.5 + Math.floor(index / 4) * 4.4 },
  })),
  landmarks: [
    landmark('stage', 'Stage', 12, 2.4, 8, 3),
    landmark('bar', 'Bar', 22.8, 12, 1.4, 6),
    landmark('entrance', undefined, 1, 19, 1.4, 1.4),
  ],
};

/** Somebody has only begun to draw this one. */
const UNFINISHED: HallPlan = {
  width: 18,
  depth: 16,
  parts: [
    {
      id: 'A',
      name: 'Chairs',
      kind: 'rows',
      at: { x: 9, y: 7 },
      rows: rows(4, 12, 0),
    },
  ],
  landmarks: [],
};

export const HALLS = {
  'concert-hall': CONCERT_HALL,
  theatre: THEATRE,
  arena: ARENA,
  'conference-center': CONFERENCE,
  'open-air': OPEN_AIR,
  dinner: DINNER,
  unfinished: UNFINISHED,
} as const;
