/** The drawing area. The picture has the same shape, whatever the screen. */
export const WIDTH = 600;
export const HEIGHT = 200;

export type Point = readonly [x: number, y: number];
export type Stroke = readonly Point[];

/** Lines that bend through the middle between two points look like ink. */
export function toPath(strokes: readonly Stroke[]): string {
  return strokes.map(strokeToPath).join('');
}

/** The signature as a picture, for the `src` of an image or to keep with a contract. */
export function pictureOfDrawing(strokes: readonly Stroke[]): string {
  return toPicture(
    `<path d="${toPath(strokes)}" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  );
}

export function pictureOfName(name: string): string {
  const size = Math.min(72, Math.round((WIDTH * 1.7) / name.length));
  return toPicture(
    `<text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-family="cursive" font-size="${size}">${escapeText(name)}</text>`,
  );
}

function strokeToPath([first, ...rest]: Stroke): string {
  if (!first) return '';
  const start = `M${first.join(' ')}`;
  // A dot, such as the one on an i.
  if (!rest.length) return `${start}h0`;
  const curves = rest.map((point, index) => {
    const next = rest[index + 1];
    if (!next) return `L${point.join(' ')}`;
    const middle = [
      Math.round((point[0] + next[0]) / 2),
      Math.round((point[1] + next[1]) / 2),
    ];
    return `Q${point.join(' ')} ${middle.join(' ')}`;
  });
  return start + curves.join('');
}

function toPicture(content: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">${content}</svg>`;
  // Parentheses would end a `url()` in CSS, and quotes an attribute.
  return `data:image/svg+xml,${encodeURIComponent(svg).replace(
    /[()']/g,
    (character) => `%${character.charCodeAt(0).toString(16)}`,
  )}`;
}

function escapeText(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
