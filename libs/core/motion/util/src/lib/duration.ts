const STANDARD = 200;

/** Milliseconds in a CSS time such as `0.2s` or `200ms`. */
export function parseDuration(css: string): number | undefined {
  const [, value, unit] = /^\s*([\d.]+)(ms|s)\s*$/.exec(css) ?? [];
  if (!value) return undefined;
  return unit === 's' ? Number(value) * 1000 : Number(value);
}

/**
 * How long a movement of this element takes, in milliseconds: the theme's
 * `--motion`, or 0 for people who asked for less movement. Browser only.
 */
export function motionDuration(element: Element): number {
  const view = element.ownerDocument.defaultView;
  if (!view || prefersLessMotion(view)) return 0;
  const chosen = view.getComputedStyle(element).getPropertyValue('--motion');
  return parseDuration(chosen) ?? STANDARD;
}

function prefersLessMotion(view: Window): boolean {
  return (
    typeof view.matchMedia === 'function' &&
    view.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
