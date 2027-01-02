import { Type } from '@angular/core';
import { FormStep } from '@marketplace/core/forms/util';
import { DomainStore, KindStore } from '@marketplace/core/kinds/data-access';
import { KindViews } from '@marketplace/core/kinds/util';
import { ReportDescription } from '@marketplace/core/reporting/util';
import { MenuAction } from '@marketplace/core/actions/ui';

/* eslint-disable @typescript-eslint/no-explicit-any -- which kind of thing a page shows is only known to its description */
export type AnyStore = DomainStore & Partial<KindStore<any, any>>;
export type AnyViews = KindViews<any>;
/* eslint-enable @typescript-eslint/no-explicit-any */

/** What all pages of a domain have in common. */
export interface DomainPages {
  /** `fleet/vehicles`. Its pages are at that address, and its permissions are `fleet.vehicles.view` and `.manage`. */
  readonly domain: string;
  /** Who gets in. Everybody unless it says so. */
  readonly access?: 'signed-in' | 'permission';
  /** Every market has it, so nobody can switch it off. */
  readonly isAlwaysOn?: boolean;
  /** Lists, moves and changes what the pages show. */
  readonly store?: Type<DomainStore>;
  /** What the domain is about. */
  readonly views?: AnyViews;
  /** Buyers look at one thing at a time: no ticking of several to change them together. */
  readonly oneByOne?: boolean;
  /** Everybody looks at these here. Whoever owns them works on them elsewhere. */
  readonly isOnShow?: boolean;
  /** What can be done with one, besides the steps of its status. */
  readonly actions?: readonly PageAction[];
}

/** Something to do with one, maybe only while it is in one of these statuses. */
export interface PageAction extends MenuAction {
  /** Such as paying for an offer once it is `accepted`. */
  readonly onlyWhen?: readonly string[];
}

/** What the address of a page says, before anybody opened it. */
export interface NextAddress {
  readonly id: string;
  readonly params: Readonly<Record<string, string>>;
}

export type LoadAhead = (address: NextAddress) => void;

interface AnyPage {
  /** In the address, and in the configuration of a market: `add-a-vehicle`. */
  readonly name: string;
  readonly title: string;
  /**
   * Visitors sign in first, also where the others are for everybody. Or only
   * when this says so, which can `inject()` what it needs to know.
   */
  readonly signedIn?: boolean | (() => boolean);
}

interface PageWithIntro extends AnyPage {
  /** What it is good for, in one sentence. */
  readonly intro: string;
}

/** About another kind of thing than the domain. */
interface AboutAnother {
  readonly views?: AnyViews;
  /** The function of the store that lists them: `listings`. */
  readonly all?: string;
}

/** Many of the same: to browse as cards, or to work through as a table. */
export interface ListPage extends PageWithIntro, AboutAnother {
  readonly page: 'list';
  /** What the page is about, such as `{ status: 'open' }`. Nobody can take it away. */
  readonly always?: Readonly<Record<string, string>>;
  /** For people who choose rather than work. */
  readonly asCards?: boolean;
}

/** One thing, whose id is in the address. */
export interface DetailPage extends AnyPage, AboutAnother {
  readonly page: 'detail';
  /** The function of the store that finds one: `listing`. */
  readonly one?: string;
  /** What stands below it, instead of more of the same. */
  readonly related?: AboutAnother;
  /** What came before is over, such as a checkout, so nothing leads back. */
  readonly isEnd?: boolean;
}

/** Figures on top, then the newest, then where to go on. */
export interface OverviewPage extends PageWithIntro, AboutAnother {
  readonly page: 'overview';
  readonly always?: Readonly<Record<string, string>>;
  readonly notes?: readonly {
    readonly heading: string;
    readonly text: string;
  }[];
}

interface FormPage extends PageWithIntro {
  /** On the button. */
  readonly submit: string;
  /** Once it was sent. */
  readonly done: string;
}

/** Sends what somebody filled in to whoever answers it. */
export interface AskPage extends FormPage {
  readonly page: 'ask';
  /** Without any, the button is all there is. */
  readonly steps?: readonly FormStep[];
  /** The kind of thing it is about, whose id is in the address: `listing` for `?listingId=demo:4`. */
  readonly about?: string;
}

/** Keeps what somebody chose, and starts with it the next time. */
export interface SettingsPage extends FormPage {
  readonly page: 'settings';
  readonly steps: readonly FormStep[];
}

/** Makes a new one of what the domain is about. */
export interface CreatePage extends FormPage {
  readonly page: 'create';
  readonly about?: string;
}

/** Changes the one whose id is in the address. */
export interface ChangePage extends FormPage {
  readonly page: 'change';
}

/** One column of a list people keep themselves. */
export interface OwnColumn {
  readonly name: string;
  readonly label: string;
  readonly type: 'text' | 'number' | 'date' | 'yes';
}

/** A list a person or a team keeps themselves: passkeys, rules, sizes. */
export interface OwnListPage extends PageWithIntro {
  readonly page: 'own-list';
  readonly columns: readonly OwnColumn[];
}

/** A few numbers over time, and what they are made of. */
export interface ReportPage {
  readonly page: 'report';
  readonly name: string;
  readonly report: ReportDescription;
  readonly needsId?: boolean;
  readonly signedIn?: boolean;
}

/** One that is like no other. */
export interface OwnPage extends AnyPage {
  readonly page: 'own';
  readonly needsId?: boolean;
  /** Somebody finishes something here, such as paying: nothing around it leads away. */
  readonly isCalm?: boolean;
  /**
   * For whoever got a link to just this page, such as a child: without the
   * header, and nobody is asked what a visit may be used for.
   */
  readonly isAlone?: boolean;
  readonly load: () => Promise<Type<unknown>>;
  /**
   * Asks for what the page needs first, once somebody points at a link to it.
   * It can `inject()`.
   */
  readonly ahead?: LoadAhead;
}

/** Pages that differ only in what they say here. */
export type SharedPage =
  | ListPage
  | DetailPage
  | OverviewPage
  | AskPage
  | SettingsPage
  | CreatePage
  | ChangePage
  | OwnListPage;

export type PageDescription = SharedPage | ReportPage | OwnPage;
