import { FocusPoint } from '@marketplace/core/media/util';
import { Size } from '@marketplace/toolkit/geometry';
import { ColorLook, PLAIN_LOOK, isSameLook } from './color-look';
import {
  Part,
  PictureMark,
  mirrorMark,
  mirrorPart,
  turnMark,
  turnPart,
} from './picture-mark';

/**
 * What was done to a picture. The file itself stays as it is until somebody
 * saves, so every step can be taken back.
 *
 * Shares are of the picture after it was turned and mirrored.
 */
export interface PictureEdit {
  /** Quarters to the right. */
  readonly turn: 0 | 1 | 2 | 3;
  /** Left and right are swapped, after the turn. */
  readonly mirrored: boolean;
  /** Degrees to the right, for a horizon that hangs. */
  readonly straighten: number;
  readonly crop: Part;
  readonly look: ColorLook;
  readonly marks: readonly PictureMark[];
  readonly focus?: FocusPoint;
}

const ALL: Part = { x: 0, y: 0, width: 1, height: 1 };

export const UNTOUCHED: PictureEdit = {
  turn: 0,
  mirrored: false,
  straighten: 0,
  crop: ALL,
  look: PLAIN_LOOK,
  marks: [],
};

/** More than this and too little of the picture is left. */
export const MOST_STRAIGHTENING = 30;

/** Without the focus, which is no change of the picture itself. */
export function hasNewPixels(edit: PictureEdit): boolean {
  const { x, y, width, height } = edit.crop;
  return (
    edit.turn !== 0 ||
    edit.mirrored ||
    edit.straighten !== 0 ||
    edit.marks.length > 0 ||
    !isSameLook(edit.look, PLAIN_LOOK) ||
    x !== 0 ||
    y !== 0 ||
    width !== 1 ||
    height !== 1
  );
}

/** A quarter to the right, with everything that is on it. */
export function turnRight(edit: PictureEdit): PictureEdit {
  const { turn, mirrored, crop, marks, focus } = edit;
  return {
    ...edit,
    // What was mirrored turns the other way round.
    turn: ((turn + (mirrored ? 3 : 1)) % 4) as PictureEdit['turn'],
    crop: turnPart(crop),
    marks: marks.map(turnMark),
    ...(focus && { focus: { x: 1 - focus.y, y: focus.x } }),
  };
}

export function mirror(edit: PictureEdit): PictureEdit {
  const { mirrored, straighten, crop, marks, focus } = edit;
  return {
    ...edit,
    mirrored: !mirrored,
    straighten: straighten ? -straighten : 0,
    crop: mirrorPart(crop),
    marks: marks.map(mirrorMark),
    ...(focus && { focus: { ...focus, x: 1 - focus.x } }),
  };
}

/** The size of the picture once it is turned, before anything is cut off. */
export const turnedSize = (
  { turn }: Pick<PictureEdit, 'turn'>,
  { width, height }: Size,
): Size => (turn % 2 ? { width: height, height: width } : { width, height });

/**
 * The largest part with this shape, around what was chosen before.
 * `ratio` is width by height in pixels, `size` that of the turned picture.
 */
export function cropTo(crop: Part, ratio: number, size: Size): Part {
  // In shares a square of a wide picture is taller than wide.
  const shape = (ratio * size.height) / size.width;
  const width = Math.min(1, shape);
  const height = Math.min(1, 1 / shape);
  const center = { x: crop.x + crop.width / 2, y: crop.y + crop.height / 2 };
  return {
    x: Math.min(1 - width, Math.max(0, center.x - width / 2)),
    y: Math.min(1 - height, Math.max(0, center.y - height / 2)),
    width,
    height,
  };
}

/** How much larger a tilted picture has to be, so that no corner stays empty. */
export function coverScale(degrees: number, { width, height }: Size): number {
  const angle = (Math.abs(degrees) * Math.PI) / 180;
  const longer = Math.max(width / height, height / width);
  return Math.cos(angle) + longer * Math.sin(angle);
}

/** Puts the file where the edit wants it, as an SVG `transform`. */
export function placePicture(
  edit: Pick<PictureEdit, 'turn' | 'mirrored' | 'straighten'>,
  file: Size,
): string {
  const { width, height } = turnedSize(edit, file);
  const scale = coverScale(edit.straighten, { width, height });
  // The last one happens first.
  return [
    `translate(${round(width / 2)} ${round(height / 2)})`,
    edit.straighten && `rotate(${edit.straighten}) scale(${round(scale)})`,
    edit.mirrored && 'scale(-1 1)',
    edit.turn && `rotate(${edit.turn * 90})`,
    `translate(${round(-file.width / 2)} ${round(-file.height / 2)})`,
  ]
    .filter(Boolean)
    .join(' ');
}

/** The focus as a share of what is left after cutting. */
export function focusAfterCrop({
  focus,
  crop,
}: Pick<PictureEdit, 'focus' | 'crop'>): FocusPoint | undefined {
  if (!focus) return undefined;
  const share = (at: number, start: number, length: number) =>
    Math.min(1, Math.max(0, (at - start) / length));
  return {
    x: share(focus.x, crop.x, crop.width),
    y: share(focus.y, crop.y, crop.height),
  };
}

const round = (number: number) => Number(number.toFixed(4));
