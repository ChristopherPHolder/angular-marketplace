import { FocusPoint } from '@marketplace/core/media/util';
import { Size } from '@marketplace/toolkit/geometry';
import { Part } from './picture-mark';

/**
 * What a frame of another shape shows of a picture: as much as fits, the way
 * `object-fit: cover` cuts it, with the focus as close to its place as it gets.
 * `part` is what is left of the picture, `size` the picture it is a part of.
 */
export function frameAround(
  ratio: number,
  part: Part,
  size: Size,
  focus: FocusPoint = { x: 0.5, y: 0.5 },
): Part {
  const shape = (ratio * size.height) / size.width;
  const width = Math.min(part.width, part.height * shape);
  const height = Math.min(part.height, part.width / shape);
  return {
    x: part.x + (part.width - width) * focus.x,
    y: part.y + (part.height - height) * focus.y,
    width,
    height,
  };
}
