import { Canvas, Drawing } from '../drawing';
import { shade } from '../math/colors';
import { polygonPath } from '../math/paths';
import { extentOf, linearScale } from '../math/scales';

export interface ChartRegion {
  readonly label: string;
  readonly value: number;
  /** Its border as longitude and latitude, the way GeoJSON writes a ring. */
  readonly border: readonly (readonly [longitude: number, latitude: number])[];
}

/** Which places have more of something, the darker the more. */
export function drawRegions(
  regions: readonly ChartRegion[],
  canvas: Canvas,
): Drawing {
  const { width, height, write } = canvas;
  const corners = regions.flatMap(({ border }) => border);
  const [west, east] = extentOf(corners.map(([longitude]) => longitude));
  const [south, north] = extentOf(corners.map(([, latitude]) => latitude));
  // A degree of longitude gets shorter towards the poles.
  const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const size = Math.min(
    (width - 4) / ((east - west) * squeeze || 1),
    (height - 4) / (north - south || 1),
  );
  const center = { x: (west + east) / 2, y: (south + north) / 2 };
  const place = ([longitude, latitude]: readonly [number, number]) => ({
    x: width / 2 + (longitude - center.x) * squeeze * size,
    y: height / 2 - (latitude - center.y) * size,
  });
  const share = linearScale(
    extentOf(
      regions.map(({ value }) => value),
      { fromZero: true },
    ),
    [0, 1],
  );
  const shapes = regions.map(({ border }) => border.map(place));
  return {
    marks: regions.flatMap(({ value }, index) => {
      const path = polygonPath(shapes[index]);
      return [
        { path, color: shade(share(value)) },
        { path, color: 'var(--color-surface)', look: 'line' as const },
      ];
    }),
    spots: regions.map(({ label, value }, index) => {
      const [left, right] = extentOf(shapes[index].map(({ x }) => x));
      const [top, bottom] = extentOf(shapes[index].map(({ y }) => y));
      return {
        title: label,
        x: (left + right) / 2,
        y: (top + bottom) / 2,
        area: polygonPath(shapes[index]),
        entries: [{ value: write(value), color: shade(share(value)) }],
      };
    }),
    table: {
      columns: ['', ''],
      rows: regions.map(({ label, value }) => [label, write(value)]),
    },
  };
}
