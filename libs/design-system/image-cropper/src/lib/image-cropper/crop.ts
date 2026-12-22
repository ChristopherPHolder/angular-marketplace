import {
  Rectangle,
  fitInside,
  keepInside,
} from '@marketplace/toolkit/geometry';

/** The part of a picture to keep. Everything is a share of the picture, from 0 to 1. */
export type Crop = Rectangle;

export interface Corner {
  readonly right: boolean;
  readonly bottom: boolean;
}

const WHOLE: Crop = { x: 0, y: 0, width: 1, height: 1 };
const SMALLEST = 0.05;

/** The largest part with this shape, in the middle. */
export function largestCrop(shape?: number): Crop {
  return shape ? fitInside({ width: shape, height: 1 }, WHOLE) : WHOLE;
}

export function moveCrop(crop: Crop, right: number, down: number): Crop {
  return keepInside({ ...crop, x: crop.x + right, y: crop.y + down }, WHOLE);
}

/**
 * Pulls one corner while the opposite one stays.
 * @param shape width divided by height, both as shares. Free when left out.
 */
export function resizeCrop(
  crop: Crop,
  corner: Corner,
  right: number,
  down: number,
  shape?: number,
): Crop {
  const wider = corner.right ? right : -right;
  const higher = corner.bottom ? down : -down;
  const roomX = corner.right ? 1 - crop.x : crop.x + crop.width;
  const roomY = corner.bottom ? 1 - crop.y : crop.y + crop.height;

  let width = clamp(crop.width + wider, SMALLEST, roomX);
  let height = clamp(crop.height + higher, SMALLEST, roomY);
  if (shape) {
    // Whichever direction is pulled further decides.
    const pulled =
      Math.abs(wider) >= Math.abs(higher * shape)
        ? crop.width + wider
        : (crop.height + higher) * shape;
    const smallest = Math.max(SMALLEST, SMALLEST * shape);
    width = clamp(pulled, smallest, Math.min(roomX, roomY * shape));
    height = width / shape;
  }
  return {
    x: corner.right ? crop.x : crop.x + crop.width - width,
    y: corner.bottom ? crop.y : crop.y + crop.height - height,
    width,
    height,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
