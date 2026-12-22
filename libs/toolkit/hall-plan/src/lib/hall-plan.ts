/** In meters. */
export interface HallPoint {
  readonly x: number;
  readonly y: number;
}

/**
 * What is special about one seat:
 * - `blocked`: never sold, such as behind a pillar
 * - `companion`: for whoever comes along with somebody in a wheelchair
 */
export type SeatMark = 'blocked' | 'wheelchair' | 'companion' | 'limited-view';

export interface MarkedSeat {
  /** Its number, as written on the seat. */
  readonly seat: number;
  readonly mark: SeatMark;
}

export interface HallRow {
  readonly name: string;
  readonly seats: number;
  /** The lowest number, 1 by default. */
  readonly first?: number;
  /** `2` for only odd or even numbers. Below zero, they count from the right. */
  readonly step?: number;
  /** Moves the row sideways, so nobody sits right behind somebody else. */
  readonly shift?: number;
  /** There is an aisle after so many seats, from the left. */
  readonly aisles?: readonly number[];
  readonly marks?: readonly MarkedSeat[];
}

interface PartBasics {
  /** Short, and part of every ticket: `A`. Never has a `/` in it. */
  readonly id: string;
  readonly name: string;
  /** The middle. For rows, the middle of the one in front. */
  readonly at: HallPoint;
  /** In degrees, clockwise. Without it, people look up, to where the stage usually is. */
  readonly angle?: number;
  readonly floor?: string;
  /** What one sees from here. */
  readonly view?: HallPicture;
}

export interface HallPicture {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface RowsPart extends PartBasics {
  readonly kind: 'rows';
  readonly rows: readonly HallRow[];
  readonly seatGap?: number;
  readonly rowGap?: number;
  /** How far the front row is from the point it bends around. Straight without it. */
  readonly curve?: number;
}

export interface TablePart extends PartBasics {
  readonly kind: 'table';
  readonly shape: 'round' | 'long';
  readonly seats: number;
  readonly marks?: readonly MarkedSeat[];
}

export interface StandingPart extends PartBasics {
  readonly kind: 'standing';
  /** Its corners, measured from the middle. */
  readonly outline: readonly HallPoint[];
  readonly capacity: number;
}

export type HallPart = RowsPart | TablePart | StandingPart;

export type LandmarkKind =
  | 'stage'
  | 'screen'
  | 'pitch'
  | 'entrance'
  | 'exit'
  | 'bar'
  | 'stairs'
  | 'wall';

/** What helps people find their way. Nobody sits there. */
export interface HallLandmark {
  readonly id: string;
  readonly kind: LandmarkKind;
  readonly name?: string;
  readonly at: HallPoint;
  readonly angle?: number;
  readonly floor?: string;
  readonly outline: readonly HallPoint[];
}

/** Where people sit and stand in a hall, the same for every event in it. */
export interface HallPlan {
  readonly width: number;
  readonly depth: number;
  readonly floors?: readonly string[];
  readonly parts: readonly HallPart[];
  readonly landmarks: readonly HallLandmark[];
}

export const EMPTY_HALL: HallPlan = {
  width: 30,
  depth: 24,
  parts: [],
  landmarks: [],
};
