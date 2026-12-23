import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  RecordEntry,
  RecordGroup,
  RecordKind,
} from '@marketplace/records/parts/util';

export interface RecordRoute {
  readonly kind: RecordKind;
  readonly entry: RecordEntry;
  readonly group: RecordGroup;
}

/** What the page is about. Every kind has a route of its own, so it never changes. */
export function injectRecordRoute(): RecordRoute {
  return inject(ActivatedRoute).snapshot.data as RecordRoute;
}

/** Where all of a kind are, within the market. */
export const addressOf = ({ domain }: RecordGroup, { path }: RecordEntry) =>
  `records/${domain}/${path}`;
