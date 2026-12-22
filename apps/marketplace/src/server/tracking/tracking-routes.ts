import { Router, text } from 'express';
import { TrackedEvent } from '@marketplace/core/tracking/util';

const TYPES: readonly TrackedEvent['type'][] = [
  'page-view',
  'widget-view',
  'click',
];
const EVENTS_AT_ONCE = 100;

/** How often each thing was seen or clicked. Never by whom. */
export class TrackedEvents {
  private readonly counts = new Map<string, number>();

  add(event: TrackedEvent): void {
    const key = keyOf(event);
    // Whoever makes up names can't fill the memory with them.
    if (this.counts.size >= 10_000 && !this.counts.has(key)) return;
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
  }

  count(event: TrackedEvent): number {
    return this.counts.get(keyOf(event)) ?? 0;
  }
}

/**
 * `POST /api/tracking`. A beacon can't add a header, so this is the one write
 * without protection against forgery. All it can do is count.
 */
export function trackingRoutes(events: TrackedEvents): Router {
  const routes = Router();
  routes.post(
    '/',
    text({ type: ['text/plain', 'application/json'], limit: '64kb' }),
    (request, response) => {
      for (const event of readEvents(request.body)) events.add(event);
      response.status(204).end();
    },
  );
  return routes;
}

function readEvents(body: unknown): TrackedEvent[] {
  try {
    const list: unknown = JSON.parse(String(body));
    return Array.isArray(list)
      ? list.slice(0, EVENTS_AT_ONCE).filter(isEvent)
      : [];
  } catch {
    return [];
  }
}

function isEvent(event: Partial<Record<string, unknown>> | null) {
  const { type, path, widget, target } = event ?? {};
  const about = path ?? widget ?? target;
  return (
    TYPES.includes(type as TrackedEvent['type']) &&
    typeof about === 'string' &&
    about.length <= 200
  );
}

function keyOf(event: TrackedEvent): string {
  const about =
    event.type === 'page-view'
      ? event.path
      : event.type === 'click'
        ? event.target
        : event.widget;
  return `${event.type} ${about}`;
}
