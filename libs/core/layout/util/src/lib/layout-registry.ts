import { Type } from '@angular/core';
import { LayoutKind } from './layout-definition';

/** Finds frames, page templates and arrangements by name. `core/layout/data-access` provides it. */
export abstract class LayoutRegistry {
  /** Rejects when the layout doesn't exist. */
  abstract load(kind: LayoutKind, name: string): Promise<Type<unknown>>;

  /** The layout if it was loaded before. */
  abstract find(kind: LayoutKind, name: string): Type<unknown> | undefined;
}
