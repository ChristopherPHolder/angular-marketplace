import { Options } from '@marketplace/core/configuration/util';
import { OptionField } from './option-fields';

/** What a market can choose about a layout. Everything else follows from it. */
export interface OptionsDeclaration<T extends object = object> {
  /** By the name the configuration uses, in the order the studio asks. */
  readonly fields: Readonly<Record<string, OptionField>>;
  readonly standard: T;
  /** Fills in what is missing or makes no sense, and leaves out the rest. */
  readonly read: (options: Options) => T;
}

/** `type Look = OptionsOf<typeof TABS_OPTIONS>['look']` */
export type OptionsOf<D extends OptionsDeclaration> = D['standard'];

/**
 * The options of a layout, once:
 *
 * ```ts
 * export const COLUMNS_OPTIONS = defineOptions({
 *   columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
 *   dividers: yesNo(false, 'Lines between columns'),
 * });
 *
 * readonly options = input(COLUMNS_OPTIONS.standard, {
 *   transform: COLUMNS_OPTIONS.read,
 * });
 * ```
 *
 * The studio draws its form from it with `<core-layout-settings>`.
 */
export function defineOptions<
  const F extends Readonly<Record<string, OptionField>>,
>(
  fields: F,
): OptionsDeclaration<{ readonly [K in keyof F]: F[K]['standard'] }> {
  type Values = { readonly [K in keyof F]: F[K]['standard'] };
  const read = (options: Options) =>
    Object.fromEntries(
      Object.entries(fields).map(([name, field]) => [
        name,
        field.read(options[name]),
      ]),
    ) as Values;
  return { fields, standard: read({}), read };
}
