import { Canvas, ChartLabel, Drawing, Mark, Spot } from '../drawing';
import { shade } from '../math/colors';
import { rectPath } from '../math/paths';
import { extentOf } from '../math/scales';
import { shorten, textWidth } from './axes';

export interface GridData {
  readonly columns: readonly string[];
  readonly rows: readonly {
    readonly label: string;
    readonly values: readonly (number | null)[];
  }[];
}

const TOP = 22;
const GAP = 2;

/**
 * A value for every combination, the darker the more.
 * @param withNumbers writes them into the cells, where they fit
 */
export function drawGrid(
  { columns, rows }: GridData,
  canvas: Canvas,
  withNumbers = false,
): Drawing {
  const { width, height, write, writeShort } = canvas;
  const names = Math.min(
    textWidth(rows.map(({ label }) => label)) + 10,
    width * 0.3,
  );
  const cell = {
    width: (width - names) / Math.max(1, columns.length),
    height: (height - TOP) / Math.max(1, rows.length),
  };
  const [low, high] = extentOf(rows.flatMap(({ values }) => values));
  const marks: Mark[] = [];
  const spots: Spot[] = [];
  const labels: ChartLabel[] = [];
  rows.forEach(({ label, values }, row) => {
    const y = TOP + row * cell.height;
    const middle = y + cell.height / 2;
    labels.push({
      x: 0,
      y: middle,
      text: shorten(label, names - 8),
      tone: 'muted',
    });
    values.forEach((value, column) => {
      if (value === null) return;
      const x = names + column * cell.width;
      const share = high === low ? 1 : (value - low) / (high - low);
      const box = { x, y, width: cell.width - GAP, height: cell.height - GAP };
      const text = writeShort(value);
      marks.push({ path: rectPath(box, 3), color: shade(share) });
      spots.push({
        title: `${label}, ${columns[column]}`,
        x: x + cell.width / 2,
        y,
        area: rectPath({ x, y, ...cell }),
        entries: [{ value: write(value) }],
      });
      if (withNumbers && textWidth([text]) + 6 < cell.width) {
        labels.push({
          x: x + cell.width / 2,
          y: middle,
          text,
          anchor: 'middle',
          tone: share > 0.6 ? 'on-color' : 'text',
        });
      }
    });
  });
  const every = Math.ceil((textWidth(columns) + 8) / cell.width);
  columns.forEach((text, column) => {
    if (column % every) return;
    const x = names + (column + 0.5) * cell.width;
    labels.push({ x, y: TOP / 2, text, anchor: 'middle', tone: 'muted' });
  });
  return {
    marks,
    labels,
    spots,
    table: {
      columns: ['', ...columns],
      rows: rows.map(({ label, values }) => [
        label,
        ...values.map((value) => (value === null ? '–' : write(value))),
      ]),
    },
  };
}

export interface DayValue {
  /** Such as `2026-03-09`. */
  readonly date: string;
  readonly value: number;
}

const DAY = 24 * 60 * 60 * 1000;

/** Every day of some weeks, one column a week and Monday on top. */
export function drawCalendar(
  days: readonly DayValue[],
  canvas: Canvas,
  writeDay: (date: Date, part: 'weekday' | 'month' | 'day') => string,
): Drawing {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const times = sorted.map(({ date }) => Date.parse(date));
  const weekday = (time: number) => (new Date(time).getUTCDay() + 6) % 7;
  const monday = times.length ? times[0] - weekday(times[0]) * DAY : 0;
  const weekOf = (time: number) => Math.floor((time - monday) / (7 * DAY));
  const weeks = times.length ? weekOf(times[times.length - 1]) + 1 : 0;
  const rows = Array.from({ length: 7 }, (_, day) => ({
    label: writeDay(new Date(monday + day * DAY), 'weekday'),
    values: Array.from({ length: weeks }, (): number | null => null),
  }));
  times.forEach((time, index) => {
    rows[weekday(time)].values[weekOf(time)] = sorted[index].value;
  });
  const columns = Array.from({ length: weeks }, (_, week) =>
    writeDay(new Date(monday + week * 7 * DAY), 'month'),
  );
  const drawing = drawGrid({ columns, rows }, canvas);
  // The grid goes through it row by row; people think of days in order.
  const inOrder = times
    .map((time, index) => ({ time, index, day: weekday(time) }))
    .sort((a, b) => a.day - b.day || a.time - b.time);
  const spots = inOrder.map(({ time, index }, place) => ({
    index,
    spot: {
      ...drawing.spots[place],
      title: writeDay(new Date(time), 'day'),
    },
  }));
  return {
    ...drawing,
    labels: drawing.labels?.filter(isFirstOfItsName),
    spots: spots.sort((a, b) => a.index - b.index).map(({ spot }) => spot),
    table: {
      columns: ['', ''],
      rows: sorted.map(({ value }, index) => [
        writeDay(new Date(times[index]), 'day'),
        canvas.write(value),
      ]),
    },
  };
}

/** The month above its first week only. */
function isFirstOfItsName(
  label: ChartLabel,
  index: number,
  all: readonly ChartLabel[],
): boolean {
  return (
    label.y !== TOP / 2 ||
    all.findIndex(({ y, text }) => y === label.y && text === label.text) ===
      index
  );
}
