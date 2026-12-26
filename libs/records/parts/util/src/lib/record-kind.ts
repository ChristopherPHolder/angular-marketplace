import { ResourceRef, Type } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AnyThing, KindViews } from '@marketplace/core/kinds/util';

/** The part of a loader the records explorer needs. Every entity has one. */
export interface RecordLoader {
  one(id: () => string | undefined): ResourceRef<AnyThing>;
  list(
    request: () => ListRequest | undefined,
  ): ResourceRef<Page<AnyThing> | undefined>;
}

/** Saves what somebody changed about one of them. */
export interface RecordKeeper {
  change(id: string, changes: AnyThing): Promise<unknown>;
}

/** How to load one kind of thing, and what changes it. */
export interface RecordSource {
  readonly loader: Type<RecordLoader>;
  readonly repository: Type<RecordKeeper>;
}

/**
 * Everything there is to know about one kind of thing. The pages and widgets
 * that show it are the same for all of them.
 */
export interface RecordKind extends RecordSource {
  readonly views: KindViews<AnyThing>;
}

/** One kind of thing before anything about it is loaded: what routes and links need. */
export interface RecordEntry {
  /** The name of the kind: `price-list`. */
  readonly kind: string;
  /** In the address, and the name of its list: `price-lists`. */
  readonly path: string;
  /** The name of the page about one of them: `price-list-record`. */
  readonly page: string;
  readonly label: string;
  readonly labelMany: string;
}

/** Kinds of things that belong together, such as everything about sales. */
export interface RecordGroup {
  readonly domain: string;
  readonly entries: readonly RecordEntry[];
}
