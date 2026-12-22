import { overlapOf } from '@marketplace/toolkit/geometry';

/**
 * Lets a copy of the picture fly to the bag. Resolves with `false`, without
 * having done anything, when nobody would see it or somebody asked for less
 * movement.
 */
export async function flyToBag(
  picture: HTMLElement,
  bag: HTMLElement,
): Promise<boolean> {
  const { defaultView: view, body } = picture.ownerDocument;
  const from = picture.getBoundingClientRect();
  const to = bag.getBoundingClientRect();
  const page = {
    x: 0,
    y: 0,
    width: view?.innerWidth ?? 0,
    height: view?.innerHeight ?? 0,
  };
  const canFly =
    typeof picture.animate === 'function' &&
    !view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches &&
    overlapOf(from, page) &&
    // The header with the bag may have scrolled away.
    overlapOf(to, page);
  if (!canFly) return false;

  const copy = picture.cloneNode(true) as HTMLElement;
  copy.removeAttribute('id');
  copy.setAttribute('aria-hidden', 'true');
  Object.assign(copy.style, {
    position: 'fixed',
    left: `${from.x}px`,
    top: `${from.y}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: '0',
    pointerEvents: 'none',
    zIndex: '1000',
  });
  body.append(copy);

  const x = to.x + to.width / 2 - (from.x + from.width / 2);
  const y = to.y + to.height / 2 - (from.y + from.height / 2);
  try {
    await copy.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${x}px, ${y}px) scale(0.1)`, opacity: 0.4 },
      ],
      { duration: 500, easing: 'cubic-bezier(0.5, 0, 0.75, 0)' },
    ).finished;
  } catch {
    // Cancelled halfway, such as by leaving the page. It was still added.
  } finally {
    copy.remove();
  }
  return true;
}
