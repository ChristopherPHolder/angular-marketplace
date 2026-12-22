/** Somebody opened a page. `provideTracking()` sends these by itself. */
export interface PageView {
  readonly type: 'page-view';
  /** Without the query, which can hold what somebody typed. See `pathOf()`. */
  readonly path: string;
}

/** A widget came into view, so somebody could have seen it. */
export interface WidgetView {
  readonly type: 'widget-view';
  /** Where it lives, such as `listing/details/gallery`. */
  readonly widget: string;
  readonly design?: string;
}

export interface Click {
  readonly type: 'click';
  /** What was clicked, such as `bag.add`. Never a text or a name. */
  readonly target: string;
  readonly widget?: string;
}

export type TrackedEvent = PageView | WidgetView | Click;

/** Counts what people see and use. `core/tracking/data-access` provides it. */
export abstract class Tracker {
  /** Never fails and never waits: tracking must not get in anybody's way. */
  abstract track(event: TrackedEvent): void;
}
