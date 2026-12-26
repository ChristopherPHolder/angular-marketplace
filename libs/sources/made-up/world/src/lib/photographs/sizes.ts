import type { Photographed } from './photographed';

/** Width, height and depth in centimeters. The first one whose words fit counts. */
const SIZES: readonly (readonly [RegExp, readonly [number, number, number]])[] =
  [
    [/grandfather/i, [52, 205, 28]],
    [/mantel/i, [44, 24, 14]],
    [/alarm/i, [12, 17, 6]],
    [/wall clock/i, [24, 42, 12]],
    [/bedside/i, [45, 58, 38]],
    [/wall shelf/i, [60, 48, 18]],
    [/room divider/i, [180, 195, 36]],
    [/narrow shelf/i, [62, 185, 34]],
    [/sideboard/i, [148, 78, 45]],
    [/chest of/i, [112, 88, 50]],
    [/linenfold/i, [118, 62, 52]],
    [/filing/i, [46, 132, 62]],
    [/^Storage/, [104, 190, 42]],
    [/plant stand/i, [32, 96, 32]],
    [/bistro/i, [70, 74, 70]],
    [/side table/i, [48, 55, 48]],
    [/low t|low table|coffee table/i, [110, 42, 64]],
    [/console|altar/i, [128, 82, 38]],
    [/refectory/i, [240, 76, 90]],
    [/pedestal/i, [110, 75, 110]],
    [/^Tables/, [160, 75, 85]],
    [/^Desks: School/, [70, 76, 50]],
    [/^Desks/, [140, 75, 70]],
    [/daybed/i, [198, 82, 90]],
    [/^Beds/, [162, 108, 208]],
    [/large sofa/i, [228, 84, 98]],
    [/sofa/i, [168, 86, 84]],
    [/bench stool|footstool/i, [48, 44, 38]],
    [/bench/i, [122, 86, 44]],
    [/bar stool|counter stool/i, [42, 98, 44]],
    [/camping/i, [36, 40, 34]],
    [/stool/i, [38, 48, 38]],
    [/picnic|two chairs/i, [178, 75, 150]],
    [/armchair|lounge|rocking/i, [74, 98, 78]],
    [/chair/i, [46, 88, 52]],
    [/folding screen/i, [160, 180, 3]],
    [/tall mirror/i, [72, 168, 5]],
    [/frame/i, [52, 42, 4]],
    [/chandelier/i, [76, 68, 76]],
    [/desk lamp/i, [20, 58, 34]],
    [/^Lamps/, [24, 36, 24]],
    [/cushions|basket/i, [44, 34, 44]],
    [/^Vases/, [18, 32, 18]],
  ];

/** How large it is, as far as somebody can tell from its name. */
export function sizeOf({ kind, name }: Pick<Photographed, 'kind' | 'name'>) {
  const [, size] =
    SIZES.find(([words]) => words.test(`${kind}: ${name.en}`)) ?? [];
  if (!size) return undefined;
  const [width, height, depth] = size;
  return { width, height, depth, unit: 'cm' };
}
