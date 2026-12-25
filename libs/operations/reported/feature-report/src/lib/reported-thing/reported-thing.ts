import { Component, computed, inject, input } from '@angular/core';
import { KindCard, KindLabel } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { ModerationStore } from '@marketplace/operations/moderation/data-access';
import {
  CheckedListing,
  PolicyHints,
} from '@marketplace/operations/moderation/ui';
import {
  HOUSE_RULES_DEFAULTS,
  hintsFor,
} from '@marketplace/operations/moderation/util';
import { ReportedThing as Thing } from '@marketplace/operations/reported/data-access';

/** The listing or person itself, with what our own rules say about it. */
@Component({
  selector: 'operations-reported-thing',
  imports: [CheckedListing, KindCard, KindLabel, PolicyHints, TextPipe],
  template: `@if (thing().listing; as listing) {
      <core-kind-label [kind]="listingKind" [one]="listing" />
      <operations-policy-hints [hints]="hints()" />
      <operations-checked-listing [listing]="listing" [hints]="hints()" />
    }
    @if (thing().person; as person) {
      <core-kind-card [views]="userViews" [one]="person" />
    }
    @if (!thing().listing && !thing().person) {
      <p>{{ 'It isn’t there anymore.' | text }}</p>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      justify-items: start;
    }
    :host > * {
      max-inline-size: 100%;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ReportedThing {
  protected readonly listingKind = LISTING_KIND;
  protected readonly userViews = USER_VIEWS;
  readonly thing = input.required<Thing>();

  private readonly rules = inject(ModerationStore).rules();
  protected readonly hints = computed(() => {
    const { listing } = this.thing();
    const rules = this.rules.hasValue()
      ? this.rules.value()
      : HOUSE_RULES_DEFAULTS;
    return listing ? hintsFor(listing, rules) : [];
  });
}
