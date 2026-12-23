import {
  Injector,
  ResourceRef,
  Signal,
  computed,
  inject,
  runInInjectionContext,
  untracked,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AnyRecord, RecordData } from './record-kind';

export type Records = ResourceRef<Page<AnyRecord> | undefined>;

/**
 * The records somebody asks for, as soon as it is known how to load that kind.
 * Call it where `inject()` works.
 */
export function injectRecords(
  data: () => RecordData | undefined,
  request: () => ListRequest,
): Signal<Records | undefined> {
  const injector = inject(Injector);
  return computed(() => {
    const loader = data()?.loader;
    return (
      loader &&
      untracked(() =>
        runInInjectionContext(injector, () => inject(loader).list(request)),
      )
    );
  });
}

/** The ones that are there by now. */
export const itemsOf = (
  records: Records | undefined,
): readonly AnyRecord[] | undefined =>
  records?.hasValue() ? records.value()?.items : undefined;
