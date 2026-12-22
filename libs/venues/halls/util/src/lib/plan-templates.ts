import { EMPTY_HALL, HallPart, HallPlan } from '@marketplace/toolkit/hall-plan';
import { rectangle } from './plan-edits';
import { RowShape, rowsFor } from './row-shape';

export interface PlanTemplate {
  readonly id: string;
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly hint: string;
  readonly plan: HallPlan;
}

const ROWS: RowShape = {
  rows: 12,
  seats: 12,
  growth: 0.5,
  naming: 'numbers',
  firstName: '1',
  numbering: 'from-left',
  isStaggered: true,
  aisles: [],
};

const stage = (width: number, depth: number, x: number) => ({
  id: 'stage',
  kind: 'stage' as const,
  at: { x, y: depth / 2 + 0.5 },
  outline: rectangle(width, depth),
});

/** To start from, instead of from an empty hall. */
export const PLAN_TEMPLATES: readonly PlanTemplate[] = [
  {
    id: 'theatre',
    label: 'Theatre',
    hint: 'Curved stalls with an aisle in the middle, and a balcony',
    plan: {
      width: 26,
      depth: 26,
      floors: ['Ground floor', 'Balcony'],
      parts: [
        {
          kind: 'rows',
          id: 'A',
          name: 'Stalls',
          at: { x: 13, y: 7.5 },
          floor: 'Ground floor',
          curve: 11,
          rows: rowsFor({ ...ROWS, seats: 20, growth: 1, aisles: [10] }),
        },
        {
          kind: 'rows',
          id: 'B',
          name: 'Balcony',
          at: { x: 13, y: 16 },
          floor: 'Balcony',
          curve: 19,
          rows: rowsFor({ ...ROWS, rows: 5, seats: 30, growth: 1 }),
        },
      ],
      landmarks: [stage(12, 5, 13)],
    },
  },
  {
    id: 'club',
    label: 'Club night',
    hint: 'Room to stand in front, and a few tables at the back',
    plan: {
      width: 20,
      depth: 22,
      parts: [
        {
          kind: 'standing',
          id: 'S1',
          name: 'Dance floor',
          at: { x: 10, y: 9.5 },
          outline: rectangle(14, 8),
          capacity: 280,
        },
        ...grid(4, 1, 6, 4.2).map(
          ({ x, y }, index): HallPart => ({
            kind: 'table',
            shape: 'round',
            id: `T${index + 1}`,
            name: `T${index + 1}`,
            at: { x: 3.7 + x, y: 17 + y },
            seats: 6,
          }),
        ),
      ],
      landmarks: [
        stage(10, 3.5, 10),
        {
          id: 'bar',
          kind: 'bar',
          at: { x: 19, y: 10 },
          angle: 90,
          outline: rectangle(6, 1.2),
        },
      ],
    },
  },
  {
    id: 'banquet',
    label: 'Dinner',
    hint: 'Twenty round tables of eight',
    plan: {
      width: 24,
      depth: 24,
      parts: grid(5, 4, 4.4, 4.2).map(
        ({ x, y }, index): HallPart => ({
          kind: 'table',
          shape: 'round',
          id: `T${index + 1}`,
          name: `T${index + 1}`,
          at: { x: 3.2 + x, y: 8 + y },
          seats: 8,
        }),
      ),
      landmarks: [stage(8, 3, 12)],
    },
  },
  {
    id: 'conference',
    label: 'Conference',
    hint: 'Straight rows, two aisles, places for wheelchairs in front',
    plan: {
      width: 24,
      depth: 20,
      parts: [
        {
          kind: 'rows',
          id: 'A',
          name: 'Hall',
          at: { x: 12, y: 6 },
          rows: rowsFor({
            ...ROWS,
            rows: 14,
            seats: 24,
            growth: 0,
            isStaggered: false,
            aisles: [6, 18],
          }).map((row, index) =>
            index
              ? row
              : {
                  ...row,
                  marks: [
                    { seat: 1, mark: 'wheelchair' as const },
                    { seat: 2, mark: 'companion' as const },
                    { seat: 23, mark: 'companion' as const },
                    { seat: 24, mark: 'wheelchair' as const },
                  ],
                },
          ),
        },
      ],
      landmarks: [stage(10, 3, 12)],
    },
  },
  {
    id: 'empty',
    label: 'Empty hall',
    hint: 'Only four walls, 30 by 24 meters',
    plan: EMPTY_HALL,
  },
];

function grid(columns: number, rows: number, right: number, down: number) {
  return Array.from({ length: columns * rows }, (_, index) => ({
    x: Math.round((index % columns) * right * 10) / 10,
    y: Math.round(Math.floor(index / columns) * down * 10) / 10,
  }));
}
