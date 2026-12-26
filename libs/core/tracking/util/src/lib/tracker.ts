import { Injectable } from '@angular/core';
import type { CameFrom } from './came-from';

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

/** Somebody pressed a link or a button in a widget, whatever that did. */
export interface WidgetClick {
  readonly type: 'widget-click';
  readonly widget: string;
}

export interface Click {
  readonly type: 'click';
  /** What was clicked, such as `bag.add`. Never a text or a name. */
  readonly target: string;
  /** The one it was about, such as `demo:4`. */
  readonly listing?: string;
}

export type TrackedEvent = PageView | WidgetView | WidgetClick | Click;

/** What a browser sends to `POST /markets/:market/tracking`. */
export interface Tracked {
  readonly from: CameFrom;
  readonly events: readonly TrackedEvent[];
}

/**
 * Counts what people see and use. `core/tracking/data-access` provides it. Until
 * then nothing is counted.
 */
@Injectable({ providedIn: 'root', useFactory: () => new NothingCounted() })
export abstract class Tracker {
  /** Never fails and never waits: tracking must not get in anybody's way. */
  abstract track(event: TrackedEvent): void;
}

class NothingCounted extends Tracker {
  track(): void {
    // Nobody listens.
  }
}
