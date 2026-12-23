import { Injector, Service, inject, untracked } from '@angular/core';
import { Condition } from '@marketplace/core/configuration/util';
import { Experiments } from '@marketplace/core/experiments/util';
import { Session } from '@marketplace/core/session/util';
import { PageClock } from './page-clock';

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

  /** @param listingType the kind of listing the page is about, once it is known */
  hold(when: Condition | undefined, listingType?: string): boolean {
    if (!when) return true;
    const user = this.session.user();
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
