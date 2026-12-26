import { ResourceRef, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { More } from '@marketplace/core/kinds/data-access';
import { Thing } from '@marketplace/core/kinds/util';
import { PageLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { AnyStore, AnyViews, DomainPages, SharedPage } from './pages';

/** What a shared page finds in its route. */
export interface OpenPage<P extends SharedPage = SharedPage> {
  readonly about: DomainPages;
  readonly page: P;
  /** What markets call it in their configuration: `fleet/vehicles/vehicles`. */
  readonly configName: string;
  /** What somebody needs to change things here. Nothing where everybody inside may. */
  readonly permission?: string;
  /** The page with all of them. */
  readonly back?: PageLink;
  /** Where to go once something was sent. */
  readonly next?: PageLink;
  /** The other pages that need no id. */
  readonly others: readonly PageLink[];
  /** The page about one of these, without the id. */
  readonly linkFor: (views: AnyViews) => string | undefined;
}

/** Every page has a route of its own, so what it is about never changes. */
export function injectOpenPage<P extends SharedPage>() {
  const open = inject(ActivatedRoute).snapshot.data['open'] as OpenPage<P>;
  const { about, page, permission } = open;
  const permissions = inject(Permissions);
  if (!about.store) throw new Error(`${about.domain} needs a store`);
  return {
    ...open,
    store: inject(about.store) as AnyStore,
    /** People who may look, but not touch, see no buttons. */
    canManage: computed(() => !permission || permissions.can(permission)),
    title: page.title,
    /** Pages about one thing have none: the thing speaks for itself. */
    intro: 'intro' in page ? page.intro : '',
    /** Whether search engines may not show it. */
    isPrivate: Boolean(about.access),
  };
}

type Lists = ((
  request?: () => ListRequest | undefined,
) => ResourceRef<Page<Thing> | undefined>) &
  Partial<Pick<More<Thing>, 'some'>>;
type Finds = (id: () => string) => ResourceRef<Thing | undefined>;

/** How a store lists what a page shows: `store.list()`, or `store.listings()` for another kind. */
export function listsOf(store: AnyStore, all = 'list'): Lists {
  const lists = (store as unknown as Record<string, Lists>)[all];
  // Its own list is a method, which needs its store.
  return lists.some ? lists : lists.bind(store);
}

export function findsOf(store: AnyStore, one = 'one'): Finds {
  return (id) => (store as unknown as Record<string, Finds>)[one](id);
}

/** For pages with a title of their own. */
export function describeOpenPage({
  title,
  intro,
  isPrivate,
}: {
  readonly title: string;
  readonly intro: string;
  readonly isPrivate: boolean;
}): void {
  describePage(() => ({ title, description: intro, isPrivate }));
}

export function viewsOf(
  { views }: { readonly views?: AnyViews },
  about: DomainPages,
): AnyViews {
  const shown = views ?? about.views;
  if (!shown) throw new Error(`${about.domain} doesn’t say what it is about`);
  return shown;
}
