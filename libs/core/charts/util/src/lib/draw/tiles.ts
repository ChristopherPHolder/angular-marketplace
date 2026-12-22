import { Canvas, ChartSlice, Drawing } from '../drawing';
import { chartColor, tint } from '../math/colors';
import { squarify } from '../math/partition';
import { rectPath } from '../math/paths';
import { shorten } from './axes';
import { listTable } from './bars';

/** Many parts of a whole, each as large as its value. */
export function drawTiles(
  slices: readonly ChartSlice[],
  canvas: Canvas,
): Drawing {
  const { width, height, write } = canvas;
  const sorted = [...slices].sort((a, b) => b.value - a.value);
  const tiles = squarify(sorted, { x: 0, y: 0, width, height });
  return {
    marks: tiles.map(({ index, ...tile }) => ({
      path: rectPath(
        {
          ...tile,
          width: Math.max(1, tile.width - 2),
          height: Math.max(1, tile.height - 2),
        },
        3,
      ),
      color: tint(chartColor(index)),
    })),
    labels: tiles
      .filter((tile) => tile.height > 24)
      .map(({ slice, x, y, width: room }) => ({
        x: x + 8,
        y: y + 15,
        text: shorten(slice.label, room - 16),
      })),
    spots: tiles.map(({ slice, index, ...tile }) => ({
      title: slice.label,
      x: tile.x + tile.width / 2,
      y: tile.y + Math.min(24, tile.height / 2),
      area: rectPath(tile),
      entries: [{ value: write(slice.value), color: chartColor(index) }],
    })),
    table: listTable(sorted, canvas),
  };
}
