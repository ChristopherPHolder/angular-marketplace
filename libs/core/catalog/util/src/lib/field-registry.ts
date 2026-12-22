import { Type } from '@angular/core';

/** The places an attribute is drawn. Each field type has a component for every one. */
export type FieldSurface =
  | 'display'
  | 'card-label'
  | 'filter'
  | 'form-input'
  | 'comparison-cell'
  | 'table-cell'
  | 'settings';

/**
 * How one type of attribute is drawn. Every component has the inputs
 * `attribute: AttributeDefinition` and `value: unknown`. `filter`,
 * `form-input` and `settings` also have an output `valueChange`.
 */
export interface FieldDefinition {
  /** The name of its library in `fields/`, such as `multiple-choice`. */
  readonly type: string;
  readonly load: Readonly<Record<FieldSurface, () => Promise<Type<unknown>>>>;
}

/** Finds the component that draws an attribute. `core/catalog/data-access` provides it. */
export abstract class FieldRegistry {
  /**
   * Loads fields ahead of rendering, so the server and the browser draw the
   * same thing at once. Types that don't exist are skipped.
   *
   * @param surfaces only what the page needs, or everything
   */
  abstract preload(
    types: readonly string[],
    surfaces?: readonly FieldSurface[],
  ): Promise<void>;

  /** A field that is loaded. Reactive when read in a template. */
  abstract find(type: string, surface: FieldSurface): Type<unknown> | undefined;
}
