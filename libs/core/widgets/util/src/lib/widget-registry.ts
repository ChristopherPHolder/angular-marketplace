import { Type } from '@angular/core';

/** Finds widgets by name. `core/widgets/data-access` provides it. */
export abstract class WidgetRegistry {
  /**
   * Loads widgets ahead of rendering, so the server and the browser draw the
   * same thing at once. Names that don't exist or are switched off are skipped.
   */
  abstract preload(names: readonly string[]): Promise<void>;

  /** A widget that is loaded and switched on. */
  abstract find(name: string): Type<unknown> | undefined;
}
