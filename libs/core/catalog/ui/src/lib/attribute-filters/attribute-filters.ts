import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import {
  FilterDefinition,
  FilterValue,
  FilterValues,
  RangeFilter,
  filtersOf,
  isFilterSet,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Select } from '@marketplace/design-system/select';
import { Field } from '../field/field';

/** How many options stand there before somebody asks for more. */
const MOST = 8;
/** From here on, somebody can look for one by its name. */
const LONG = 20;

/** How many there are of each option, by the attribute's name. */
export type OptionCounts = Readonly<
  Record<string, ReadonlyMap<string, number>>
>;

/** A filter for every attribute that can have one: `[(values)]="filters"`. */
@Component({
  selector: 'core-attribute-filters',
  imports: [Field, NgTemplateOutlet, NumberPipe, Select, TextPipe],
  templateUrl: './attribute-filters.html',
  styleUrl: './attribute-filters.scss',
})
export class AttributeFilters {
  readonly type = input.required<ListingType>();
  /** Only what is set, so an empty object means no filters. */
  readonly values = model<FilterValues>({});

  /** Only these, in this order. All of them without it. */
  readonly names = input<readonly string[]>();
  /** Shown behind each option. What nobody would find comes last. */
  readonly counts = input<OptionCounts>({});

  private readonly texts = inject(Texts);
  private readonly opened = signal<readonly string[]>([]);
  private readonly words = signal<Readonly<Record<string, string>>>({});

  protected readonly filters = computed(() => {
    const values = this.values();
    const all = filtersOf(this.type());
    const wanted = this.names()?.flatMap(
      (name) => all.find((one) => one.name === name) ?? [],
    );
    return (wanted ?? all).map((definition) => {
      const value = values[definition.name];
      return {
        ...definition,
        ...this.optionsOf(definition, value),
        value,
        isSet: isFilterSet(value),
        range: (value ?? {}) as RangeFilter,
        chosen: Array.isArray(value) ? (value as readonly string[]) : [],
      };
    });
  });

  private optionsOf(
    { name, options, kind }: FilterDefinition,
    value: FilterValue | undefined,
  ) {
    const counts = this.counts()[name];
    const words = this.words()[name] ?? '';
    const chosen = Array.isArray(value) ? (value as readonly string[]) : [];
    const fitting = options.filter((option) =>
      this.texts.text(option).toLowerCase().includes(words.toLowerCase()),
    );
    // Those there are most of come first, otherwise as the market put them.
    const sorted =
      counts && kind === 'list'
        ? fitting.toSorted(
            (one, other) => (counts.get(other) ?? 0) - (counts.get(one) ?? 0),
          )
        : fitting;
    const isLong = options.length > LONG;
    const isOpen =
      kind === 'menu' ||
      this.opened().includes(name) ||
      sorted.length <= MOST + 1;
    const shown = isOpen
      ? sorted
      : sorted.filter(
          (option, index) => index < MOST || chosen.includes(option),
        );
    return {
      counts,
      words,
      shown,
      more: sorted.length - shown.length,
      isLong,
      // Most fields have a filter of their own, for a few options without counts.
      isOwn: kind === 'menu' || (kind === 'list' && (isLong || !!counts)),
    };
  }

  protected open({ name }: FilterDefinition): void {
    this.opened.update((names) => [...names, name]);
  }

  protected lookFor({ name }: FilterDefinition, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.words.update((words) => ({ ...words, [name]: value }));
  }

  protected change({ name }: FilterDefinition, value: unknown): void {
    const filter = value as FilterValue | undefined;
    this.values.update((values) => {
      const { [name]: _before, ...others } = values;
      return filter !== undefined && isFilterSet(filter)
        ? { ...others, [name]: filter }
        : others;
    });
  }

  protected limit(
    filter: FilterDefinition & { range: RangeFilter },
    end: keyof RangeFilter,
    event: Event,
  ): void {
    const { valueAsNumber } = event.target as HTMLInputElement;
    const limit = Number.isNaN(valueAsNumber) ? undefined : valueAsNumber;
    this.change(filter, { ...filter.range, [end]: limit });
  }

  protected choose(filter: FilterDefinition, value: string): void {
    this.change(filter, value ? [value] : undefined);
  }

  protected toggle(
    filter: FilterDefinition & { chosen: readonly string[] },
    option: string,
  ): void {
    const { chosen } = filter;
    this.change(
      filter,
      chosen.includes(option)
        ? chosen.filter((one) => one !== option)
        : [...chosen, option],
    );
  }
}
