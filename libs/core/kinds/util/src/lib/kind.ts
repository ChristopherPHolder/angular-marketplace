import { Type } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';

/** What everything we keep has, whatever kind it is. */
export interface Thing {
  readonly id: string;
  readonly status?: string;
}

/** One of a few answers. The label is in English, for the `text` pipe. */
export interface KindChoice<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

/** Which answers there are: `type VehicleStatus = ChoiceIn<typeof VEHICLE_STATUSES>`. */
export type ChoiceIn<Choices extends readonly KindChoice[]> =
  Choices[number]['value'];

/** Where one can stand, and how it gets there. */
export interface KindStatus<Value extends string = string>
  extends KindChoice<Value> {
  /** What may come after it. Whoever keeps it checks this again. */
  readonly next: readonly Value[];
  /** Somebody still has to do something, or something still happens by itself. */
  readonly isOpen?: boolean;
  /** On the button that takes it there: `Send to the workshop`. */
  readonly step?: string;
  /** People may regret it, so it asks before it happens. */
  readonly isFinal?: boolean;
}

export type KindFieldType =
  | 'attributes'
  | 'choice'
  | 'coordinates'
  | 'date'
  | 'flag'
  | 'format'
  | 'items'
  | 'list'
  | 'long-text'
  | 'money'
  | 'number'
  | 'object'
  | 'percentage'
  | 'picture'
  | 'pictures'
  | 'rating'
  | 'record'
  | 'reference'
  | 'text';

/** One thing we know about each of them. */
export interface KindField<Name extends string = string> {
  readonly name: Name;
  readonly label: string;
  readonly kind: KindFieldType;
  readonly optional?: boolean;
  /** Set by whoever keeps it, so nobody fills it in. */
  readonly system?: boolean;
  /** Of a number, such as `kilometer`. */
  readonly unit?: string;
  /** What there is to choose from. */
  readonly options?: readonly KindChoice[];
  /** Of a reference, or a list of them: which kind of thing it leads to. */
  readonly to?: string;
  /** Of a reference: the field with the name of what it leads to. */
  readonly nameField?: Name;
  /** Of a reference: the page about what it leads to, without the id. */
  readonly home?: string;
  /** Only staff and owners read it: how a record is kept, or what somebody told us in confidence. */
  readonly isInternal?: boolean;
  /** Of a date that just was: `5 minutes ago`. */
  readonly isRecent?: boolean;
  /** Whose it is. Everything on somebody's own pages is about them, so it isn't said there. */
  readonly isOwner?: boolean;
  /** How a form asks for it, where its kind doesn't say so. `never` when a page knows better. */
  readonly asks?: 'email' | 'phone' | 'never';
  /** What a new one has when nobody is asked. */
  readonly start?: unknown;
  /** Of an object or items: what is in one of them. */
  readonly fields?: readonly KindField[];
  /** Of a format: how to read it. The type is known elsewhere. */
  readonly read?: (value: unknown) => unknown;
  /** Of a format: the words a search finds in it. */
  readonly words?: (value: never) => string;
}

/** Which fields say most about one, for the views that have little room. */
export interface KindLook<Name extends string = string> {
  /** What its name is made of, so nothing else repeats it. */
  readonly title: readonly Name[];
  /** A picture that fills a card. */
  readonly image?: Name;
  /** A picture that stands for a person or a shop. */
  readonly avatar?: Name;
  /** One line below its name. */
  readonly subtitle?: Name;
  /** The number people look for. */
  readonly amount?: Name;
  /** For rows and tiles. The first one is the last to go when there is less room. */
  readonly facts: readonly Name[];
  /** Other facts for those that have the field `when`. */
  readonly special?: { readonly when: Name; readonly facts: readonly Name[] };
  /** A longer text, cut after a few lines. */
  readonly text?: Name;
  /** When it happened, or happens. */
  readonly moment?: Name;
  /** The words that make one worth opening, and what to say while they are missing. */
  readonly words?: { readonly name: Name; readonly missing?: string };
  /** What the highlight says already. */
  readonly highlighted?: readonly Name[];
  /** People come for the picture, so it is large. */
  readonly isLarge?: boolean;
  /** The status nobody has to read about where people choose, such as `live`. */
  readonly usual?: string;
}

export type StatusOf<T extends Thing> = NonNullable<T['status']>;

/** What every entity says about itself, once: `ORDER_KIND`. */
export interface KindDescription<Name extends string, Status extends string> {
  /** Of the entity: `price-list`. */
  readonly name: string;
  /** In addresses: `price-lists`. */
  readonly plural: string;
  /** What one is called: `Price list`. */
  readonly label: string;
  /** What several are called: `Price lists`. */
  readonly labelMany: string;
  readonly icon: string;
  /** What a list or a page calls one: a field, or `{street}, {city}`. */
  readonly title: string;
  readonly fields: readonly KindField<Name>[];
  readonly look: Omit<KindLook<Name>, 'title'>;
  /** In the order things usually go. None for what has no status. */
  readonly statuses?: readonly KindStatus<Status>[];
  /** The statuses one usually goes through, from the first to the last. */
  readonly way?: readonly Status[];
  /** The order of a list while nobody chose one: `-placedAt` has the newest first. */
  readonly sort: string;
  /** The fields with the words one is found by. */
  readonly search: readonly Name[];
  /** Under an empty list. */
  readonly emptyHint?: string;
  /** Of what happened. People move it on, but nobody deletes it. */
  readonly isRecord?: boolean;
  /** The page about one, without the id, where a domain has none of its own. */
  readonly home?: string;
}

/**
 * Everything the shared views, pages, stores and sources need to know about one
 * kind of thing, such as orders.
 */
export interface Kind<T extends Thing = Thing>
  extends Omit<KindDescription<string, string>, 'look' | 'statuses' | 'way'> {
  readonly look: KindLook;
  readonly statuses?: readonly KindStatus<StatusOf<T>>[];
  readonly way?: readonly StatusOf<T>[];
  titleOf(one: T): string;
  /** The words one is found by. */
  wordsOf(one: T): string;
  /** What may come after its status. */
  nextOf(one: Pick<T, 'status'>): readonly StatusOf<T>[];
  /** Staying the same is always fine. */
  canBecome(one: Pick<T, 'status'>, next: string): boolean;
  /** Whether somebody still has to do something, or something still happens by itself. */
  isOpen(one: Pick<T, 'status'>): boolean;
  /**
   * Reads what arrived over the network. Without a part that is always there,
   * it is `undefined`, so nothing half-finished gets on a page.
   */
  read(value: unknown): T | undefined;
  /**
   * Answers a request from a list that is already here: words, filters, order
   * and pages. Sources and fakes share it, so they agree.
   */
  select(all: readonly T[], request?: ListRequest): Page<T>;
}

/**
 * What only one kind of thing has, in views that are otherwise the same for all.
 * Every component takes the thing by the name of its kind: `[order]`.
 */
export interface KindViews<T extends Thing = Thing> {
  readonly kind: Kind<T>;
  /** What people look for in one. */
  readonly highlight?: Type<unknown>;
  /** What is in one, such as the lines of an order. */
  readonly inside?: Type<unknown>;
  /** Takes the place of a part of its page. */
  readonly page?: Partial<
    Record<'media' | 'summary' | 'facts' | 'story', Type<unknown>>
  >;
  /** Several of them, with cards of their own: takes `all`, `label`, `link`, `like` and `even`. */
  readonly collection?: Type<unknown>;
  /** What markets have widgets for, which then say it instead of the page. */
  readonly hasWidgets?: boolean;
}

/** `price-list` → `priceList`, for the names of inputs and parameters. */
export const camelName = ({ name }: Pick<Kind, 'name'>): string =>
  name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

/** What stands below its name on its page: not what the page shows in full anyway. */
export const headingOf = ({
  highlight,
  inside,
  page,
}: KindViews): Type<unknown> | undefined =>
  page?.summary ?? (inside || page?.story ? undefined : highlight);

/** One of a kind that only its description knows, where all kinds are treated alike. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- its fields are looked up by name
export type AnyThing = any;
