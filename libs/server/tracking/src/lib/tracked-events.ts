import { TrackedEvent } from '@marketplace/core/tracking/util';

/** How often each thing was seen or clicked. Never by whom. */
export class TrackedEvents {
  private readonly counts = new Map<string, number>();

  constructor(private readonly maxNames = 10_000) {}

  add(event: TrackedEvent): void {
    const key = keyOf(event);
    // Whoever makes up names can't fill the memory with them.
    if (this.counts.size >= this.maxNames && !this.counts.has(key)) return;
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
  }

  count(event: TrackedEvent): number {
    return this.counts.get(keyOf(event)) ?? 0;
  }
}

function keyOf(event: TrackedEvent): string {
  switch (event.type) {
    case 'page-view':
      return `${event.type} ${event.path}`;
    case 'widget-view':
      return `${event.type} ${event.widget}`;
    case 'click':
      return `${event.type} ${event.target}`;
  }
}
