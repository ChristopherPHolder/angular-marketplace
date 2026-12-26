/** One line, or one color of bars. `null` leaves a gap. */
export interface ChartSeries {
  readonly name: string;
  readonly values: readonly (number | null)[];
  /** Only there to compare with, such as last year. Thin and gray. */
  readonly isBackground?: boolean;
}

/** One part of a whole, or one bar. */
export interface ChartSlice {
  readonly label: string;
  readonly value: number;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** What a chart is drawn on. Units are pixels. */
export interface Canvas {
  readonly width: number;
  readonly height: number;
  /** Writes a value the way the market does. */
  readonly write: (value: number) => string;
  /** The same, shorter, for an axis. */
  readonly writeShort: (value: number) => string;
}

/** A shape made of an SVG path. */
export interface Mark {
  readonly path: string;
  readonly color: string;
  /** `wash` is a light fill under a line, `line` a stroke, `bridge` a guess. */
  readonly look?: 'fill' | 'line' | 'thin-line' | 'bridge' | 'wash';
}

export interface ChartLabel extends Point {
  readonly text: string;
  readonly anchor?: 'start' | 'middle' | 'end';
  readonly tone?: 'text' | 'muted' | 'on-color' | 'big';
}

export interface AxisTick {
  readonly at: number;
  readonly text: string;
}

export interface Axis {
  readonly side: 'left' | 'bottom';
  /** Where the axis stands, and how far its grid lines reach. */
  readonly position: number;
  readonly reach?: number;
  readonly ticks: readonly AxisTick[];
}

/** A target or limit across the whole chart, with its name and number. */
export interface Annotation {
  readonly text: string;
  readonly from: Point;
  readonly to: Point;
}

export interface LegendEntry {
  readonly name: string;
  readonly color: string;
}

/** Somewhere to point at or move to with the arrow keys. */
export interface Spot extends Point {
  /** The area that reacts, larger than what is drawn. */
  readonly area: string;
  readonly title: string;
  readonly entries: readonly SpotEntry[];
}

export interface SpotEntry {
  readonly name?: string;
  readonly value: string;
  readonly color?: string;
}

/** The same numbers, for people who can't see the chart. */
export interface ChartTable {
  readonly columns: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

/** Everything there is to draw, already placed. */
export interface Drawing {
  readonly marks: readonly Mark[];
  readonly labels?: readonly ChartLabel[];
  readonly axes?: readonly Axis[];
  readonly annotations?: readonly Annotation[];
  readonly spots: readonly Spot[];
  readonly legend?: readonly LegendEntry[];
  readonly table: ChartTable;
}

/** A thin gap around a shape, so neighbors don't run into each other. */
export function gapAround(path: string): Mark {
  return { path, color: 'var(--color-surface)', look: 'line' };
}
