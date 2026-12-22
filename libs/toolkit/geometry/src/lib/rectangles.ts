export interface Size {
  readonly width: number;
  readonly height: number;
}

/** Position from the top left. A `DOMRect` fits. */
export interface Rectangle extends Size {
  readonly x: number;
  readonly y: number;
}

/** The part two rectangles share. Touching edges share nothing. */
export function overlapOf(
  one: Rectangle,
  other: Rectangle,
): Rectangle | undefined {
  const x = Math.max(one.x, other.x);
  const y = Math.max(one.y, other.y);
  const width = Math.min(one.x + one.width, other.x + other.width) - x;
  const height = Math.min(one.y + one.height, other.y + other.height) - y;
  return width > 0 && height > 0 ? { x, y, width, height } : undefined;
}

/** From 0 to 1, such as for "at least half of the card is on screen". */
export function visibleShareOf(item: Rectangle, view: Rectangle): number {
  const visible = overlapOf(item, view);
  return visible
    ? (visible.width * visible.height) / (item.width * item.height)
    : 0;
}

/** Makes a picture as large as fits and centers it, like `object-fit: contain`. */
export function fitInside(content: Size, box: Rectangle): Rectangle {
  const scale = Math.min(
    box.width / content.width,
    box.height / content.height,
  );
  const width = content.width * scale;
  const height = content.height * scale;
  return {
    x: box.x + (box.width - width) / 2,
    y: box.y + (box.height - height) / 2,
    width,
    height,
  };
}

/** Moves a pop-up back into view. When it is too large, its start stays visible. */
export function keepInside(item: Rectangle, box: Rectangle): Rectangle {
  const keep = (at: number, size: number, start: number, room: number) =>
    Math.max(Math.min(at, start + room - size), start);
  return {
    width: item.width,
    height: item.height,
    x: keep(item.x, item.width, box.x, box.width),
    y: keep(item.y, item.height, box.y, box.height),
  };
}
