import { MapView, Offset, placeAt, zoomBy } from '@marketplace/core/maps/util';

interface Hold {
  readonly middle: Offset;
  /** How far the fingers are apart. Nothing for a single one. */
  readonly spread: number;
}

/** Turns moving fingers into a view: one drags, two also zoom. */
export class Gesture {
  private readonly pointers = new Map<number, Offset>();
  private way = 0;

  get isActive(): boolean {
    return this.pointers.size > 0;
  }

  /** A click always moves a little. This is more. */
  get isMoving(): boolean {
    return this.way > 6;
  }

  press(id: number, at: Offset): void {
    if (!this.isActive) this.way = 0;
    this.pointers.set(id, at);
  }

  move(id: number, to: Offset, view: MapView): MapView {
    const at = this.pointers.get(id);
    if (!at) return view;
    this.way += Math.hypot(to.x - at.x, to.y - at.y);
    const before = this.hold();
    this.pointers.set(id, to);
    const { middle, spread } = this.hold();
    const moved = {
      ...view,
      center: placeAt(
        { x: before.middle.x - middle.x, y: before.middle.y - middle.y },
        view,
      ),
    };
    return before.spread && spread
      ? zoomBy(moved, Math.log2(spread / before.spread), middle)
      : moved;
  }

  release(id: number): void {
    this.pointers.delete(id);
  }

  private hold(): Hold {
    const all = [...this.pointers.values()];
    const sum = all.reduce(({ x, y }, one) => ({ x: x + one.x, y: y + one.y }));
    const middle = { x: sum.x / all.length, y: sum.y / all.length };
    const spread = Math.max(
      ...all.map(({ x, y }) => Math.hypot(x - middle.x, y - middle.y)),
    );
    return { middle, spread };
  }
}
