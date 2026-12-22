/** An image that is ready to show. */
export interface Picture {
  /** Where the original is, such as `/media/demo/12.jpg`. */
  readonly src: string;
  /** What is on it, for people who can't see it. Empty when it only decorates. */
  readonly alt: string;
  /** Of the original, in pixels. They keep its place free while it loads. */
  readonly width: number;
  readonly height: number;
}

/** How much of the screen an image takes: `{ phone: '100vw', desktop: '50vw' }`. */
export interface PictureSizes {
  readonly phone: string;
  readonly desktop: string;
}

/** Few enough to be cached, close enough together to waste little. */
const WIDTHS = [160, 320, 480, 640, 960, 1280, 1920, 2560];
const DESKTOP = '(min-width: 900px)';

/** The same image, made smaller by the media host. */
export function resizedTo(src: string, width: number): string {
  if (!canResize(src)) return src;
  return `${src}${src.includes('?') ? '&' : '?'}w=${width}`;
}

/** Every size worth offering. An image is never made larger than it is. */
export function srcsetOf({ src, width }: Picture): string | undefined {
  if (!canResize(src)) return undefined;
  const smaller = WIDTHS.filter((one) => one < width);
  return [...smaller, width]
    .map((one) => `${resizedTo(src, one)} ${one}w`)
    .join(', ');
}

export function sizesOf({ phone, desktop }: PictureSizes): string {
  return `${DESKTOP} ${desktop}, ${phone}`;
}

/** Drawings have no size, and data is already here. */
function canResize(src: string): boolean {
  return !/^(data|blob):|\.svg(\?|$)/i.test(src);
}
