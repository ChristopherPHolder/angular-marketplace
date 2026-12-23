import { Injector, Service, inject, signal, untracked } from '@angular/core';
import { Condition, PersonalStore } from '@marketplace/core/configuration/util';
import { Experiments } from '@marketplace/core/experiments/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { PageClock } from './page-clock';

/** Who a preview is drawn for, and when. */
export interface Viewer {
  /** Whoever really looks, when it is missing. */
  readonly who?: 'visitor' | 'person' | 'company';
  /** Groups they belong to. */
  readonly audiences?: readonly string[];
  /** A moment, such as `2026-11-27T08:00:00Z`. Now, when it is missing. */
  readonly at?: string;
}

/**
 * Whether something is for the person who looks, at this moment. It decides what
 * is drawn and protects nothing: the browser knows the whole configuration, and
 * only the server knows what somebody may do.
 */
@Service()
export class Conditions {
  private readonly session = inject(Session);
  private readonly injector = inject(Injector);
  private readonly experiments = inject(Experiments);
  private readonly viewer = signal<Viewer>({});
  private readonly personal = inject(PersonalStore);

  /** @param listingType the kind of listing the page is about, once it is known */
  hold(when: Condition | undefined, listingType?: string): boolean {
    if (!when) return true;
    const user = this.user();
    const { signedIn, company, permission, audiences, listingTypes } = when;
    return (
      isAsWanted(signedIn, user !== undefined) &&
      isAsWanted(company, user?.organization !== undefined) &&
      (!permission || user?.permissions.includes(permission) === true) &&
      isOneOf(audiences, user?.audiences ?? []) &&
      isOneOf(listingTypes, listingType === undefined ? [] : [listingType]) &&
      this.isInGroup(when) &&
      this.isTime(when)
    );
  }

  /**
   * Draws the page as somebody else sees it. Only for a preview: what they can
   * do, and what the server gives them, stays the same.
   */
  lookAs(viewer: Viewer): void {
    this.viewer.set(viewer);
    const at = viewer.at ? Date.parse(viewer.at) : NaN;
    this.injector.get(PageClock).pretend(Number.isNaN(at) ? undefined : at);
  }

  private user(): Omit<SessionUser, 'id' | 'name'> | undefined {
    const { who, audiences } = this.viewer();
    if (who === 'visitor') return undefined;
    if (!who) {
      const user = this.session.user();
      if (!user) return undefined;
      // The groups an operator put them in count as audiences too.
      return {
        ...user,
        audiences: audiences ?? [
          ...(user.audiences ?? []),
          ...this.personal.groupIds(),
        ],
      };
    }
    return {
      permissions: [],
      audiences,
      ...(who === 'company' && { organization: who }),
    };
  }

  private isInGroup({ experiment }: Condition): boolean {
    if (!experiment) return true;
    const { name, group } = experiment;
    return this.experiments.variantOf(name, ['a', 'b']) === group;
  }

  private isTime({ from, until }: Condition): boolean {
    if (!from && !until) return true;
    // Only here, so a page without any moments has no time in it.
    const clock = untracked(() => this.injector.get(PageClock));
    const now = clock.now();
    return (
      (!from || Date.parse(from) <= now) && (!until || now < Date.parse(until))
    );
  }
}

const isAsWanted = (wanted: boolean | undefined, is: boolean) =>
  wanted === undefined || wanted === is;

const isOneOf = (
  wanted: readonly string[] | undefined,
  names: readonly string[],
) => !wanted?.length || wanted.some((name) => names.includes(name));
