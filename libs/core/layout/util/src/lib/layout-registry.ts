import { Type } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { LayoutKind } from './layout-definition';

/** Finds frames, page templates and arrangements by name. `core/layout/data-access` provides it. */
export abstract class LayoutRegistry {
  /** Loads the version for one screen. Rejects when the layout doesn't exist. */
  abstract load(
    kind: LayoutKind,
    name: string,
    screen: Screen,
  ): Promise<Type<unknown>>;

  /** The layout if it was loaded before. */
  abstract find(
    kind: LayoutKind,
    name: string,
    screen: Screen,
  ): Type<unknown> | undefined;
}
