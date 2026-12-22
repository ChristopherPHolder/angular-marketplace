import { Size, fitInside } from '@marketplace/toolkit/geometry';

/** What a canvas shows: how large, and where its top left corner is in the frame. */
export interface View {
  /** Pixels for each unit of the content. */
  readonly zoom: number;
  readonly x: number;
  readonly y: number;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** Around the content when all of it is in view, in pixels. */
const MARGIN = 24;
/** At least so much of the content stays in the frame, in pixels. */
const KEPT = 48;
/** Lines of a grid closer than this only make it gray. */
const CLOSEST = 8;

/** All of the content, in the middle of the frame. */
export function fitView(frame: Size, content: Size): View {
  const { x, y, width } = fitInside(content, {
    x: MARGIN,
    y: MARGIN,
    width: Math.max(frame.width - 2 * MARGIN, 1),
    height: Math.max(frame.height - 2 * MARGIN, 1),
  });
  return { zoom: width / content.width, x, y };
}

/**
 * As much of the content as can be read, from its top. A few words would get
 * huge otherwise, and a long list tiny.
 */
export function readView(
  frame: Size,
  content: Size,
  [least, most]: readonly [number, number],
): View {
  const all = fitView(frame, content);
  const zoom = Math.min(most, Math.max(least, all.zoom));
  if (zoom === all.zoom) return all;
  const middle = (room: number, size: number) => (room - size * zoom) / 2;
  return {
    zoom,
    x: middle(frame.width, content.width),
    y: Math.max(0, middle(frame.height, content.height)),
  };
}

/** Closer or farther, while the point under the pointer stays where it is. */
export function zoomAround(view: View, at: Point, zoom: number): View {
  const factor = zoom / view.zoom;
  return {
    zoom,
    x: at.x - (at.x - view.x) * factor,
    y: at.y - (at.y - view.y) * factor,
  };
}

/** Pushed as far as wanted, but never so far that nothing is left to see. */
export function keepInFrame(view: View, frame: Size, content: Size): View {
  const keep = (at: number, room: number, size: number) =>
    Math.min(room - KEPT, Math.max(KEPT - size * view.zoom, at));
  return {
    zoom: view.zoom,
    x: keep(view.x, frame.width, content.width),
    y: keep(view.y, frame.height, content.height),
  };
}

/** From pixels in the frame to units of the content. */
export function toContent({ zoom, x, y }: View, at: Point): Point {
  return { x: (at.x - x) / zoom, y: (at.y - y) / zoom };
}

/** Pushed just so far that a point of the content comes into the frame. */
export function reveal(view: View, frame: Size, point: Point): View {
  const push = (at: number, room: number) =>
    Math.max(KEPT - at, 0) || Math.min(room - KEPT - at, 0);
  return {
    zoom: view.zoom,
    x: view.x + push(view.x + point.x * view.zoom, frame.width),
    y: view.y + push(view.y + point.y * view.zoom, frame.height),
  };
}

/** Pixels between the lines of a grid. Far away, only every fifth is left. */
export function gridGap(grid: number, zoom: number): number {
  let gap = grid * zoom;
  while (gap > 0 && gap < CLOSEST) gap *= 5;
  return gap;
}
