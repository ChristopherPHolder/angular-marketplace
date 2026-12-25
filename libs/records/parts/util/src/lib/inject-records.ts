import {
  Injector,
  Signal,
  computed,
  inject,
  resource,
  runInInjectionContext,
  untracked,
} from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { AnyThing, KindViews } from '@marketplace/core/kinds/util';
import { RecordSource } from './record-kind';

/** Some records of a kind that is loaded along with them. */
export interface RecordFeed {
  /** What they are, once that is known. */
  readonly views: Signal<KindViews<AnyThing> | undefined>;
  /** The ones that are there by now. */
  readonly items: Signal<readonly AnyThing[] | undefined>;
  readonly hasFailed: Signal<boolean>;
  reload(): void;
}

/**
 * The records somebody asks for, as soon as it is known how to load that kind.
 * Call it where `inject()` works.
 *
 * @param load what the kind is, and where its records come from
 */
export function injectRecords(
  load: () => Promise<readonly [RecordSource, KindViews<AnyThing>]>,
  request: () => ListRequest,
): RecordFeed {
  const injector = inject(Injector);
  const kind = resource({ loader: load });
  const known = computed(() => (kind.hasValue() ? kind.value() : undefined));
  const list = computed(() => {
    const loader = known()?.[0].loader;
    return (
      loader &&
      untracked(() =>
        runInInjectionContext(injector, () => inject(loader).list(request)),
      )
    );
  });
  return {
    views: computed(() => known()?.[1]),
    items: computed(() => {
      const found = list();
      return found?.hasValue() ? found.value()?.items : undefined;
    }),
    hasFailed: computed(() => Boolean(kind.error() ?? list()?.error())),
    reload: () => (kind.error() ? kind.reload() : list()?.reload()),
  };
}
