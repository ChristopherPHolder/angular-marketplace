import { Signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { ListRequest } from '@marketplace/core/api/util';

export interface ListAddressSettings<Filter extends string = string> {
  /** The order while the address says nothing: `-askedAt` has the newest first. */
  readonly sort: string;
  /** What people can narrow the list down by. */
  readonly filters?: readonly Filter[];
  /** What the page is about. People can't take these filters away. */
  readonly always?: Readonly<Record<string, string>>;
  readonly pageSize?: number;
}

type Filters<Filter extends string> = Readonly<Record<Filter, string>>;

/**
 * What somebody looks for in a list, kept in the address, so it can be shared
 * and found again: `?q=lamp&sort=price&p=2&status=open`.
 */
export class ListAddress<Filter extends string = string> {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly query: Signal<ParamMap> = toSignal(
    this.route.queryParamMap,
    { requireSync: true },
  );

  readonly text = this.read('q');
  readonly sort = computed(() => this.read('sort')() || this.settings.sort);
  /** Starts at one. Anything that isn't a page is the first one. */
  readonly page = computed(() =>
    Math.max(1, Math.floor(Number(this.read('p')())) || 1),
  );
  /** Every filter, where an empty text means anything. */
  readonly filters = computed(
    () =>
      Object.fromEntries(
        this.names.map((name) => [name, this.read(name)()]),
      ) as Filters<Filter>,
  );
  readonly isNarrowed = computed(() =>
    [this.text(), ...Object.values(this.filters())].some(Boolean),
  );
  /** The same for a repository. */
  readonly request = computed(
    (): ListRequest => ({
      text: this.text(),
      sort: this.sort(),
      page: this.page(),
      pageSize: this.pageSize,
      filters: {
        ...Object.fromEntries(
          Object.entries<string>(this.filters()).filter(([, value]) => value),
        ),
        ...this.settings.always,
      },
    }),
  );

  constructor(private readonly settings: ListAddressSettings<Filter>) {}

  /** At least one, also for an empty list. */
  pageCount(total = 0): number {
    return Math.max(1, Math.ceil(total / this.pageSize));
  }

  /** Changes the address. A new question starts at the first page. */
  show(
    changes: Partial<Filters<Filter>> & {
      readonly text?: string;
      readonly sort?: string;
      readonly page?: number;
    },
  ): void {
    const { text, page, ...others } = changes;
    const queryParams = {
      ...others,
      ...(text !== undefined && { q: text }),
      p: page === 1 ? undefined : page,
    };
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: Object.fromEntries(
        Object.entries(queryParams).map(([name, value]) => [
          name,
          value || undefined,
        ]),
      ),
      queryParamsHandling: 'merge',
    });
  }

  /** Everything again, in the order somebody chose. */
  clear(): void {
    const nothing = Object.fromEntries(this.names.map((name) => [name, '']));
    this.show({ ...(nothing as Filters<Filter>), text: '' });
  }

  private get names(): readonly Filter[] {
    return this.settings.filters ?? [];
  }

  private get pageSize(): number {
    return this.settings.pageSize ?? 20;
  }

  private read(name: string): () => string {
    return () => this.query().get(name) ?? '';
  }
}

/** `private readonly address = injectListAddress({ sort: '-askedAt', filters: ['status'] })` */
export function injectListAddress<const Filter extends string = never>(
  settings: ListAddressSettings<Filter>,
): ListAddress<Filter> {
  return new ListAddress(settings);
}
