import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { ListingLabel } from '@marketplace/entities/listing/ui';
import { UserCard } from '@marketplace/entities/user/ui';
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
  imports: [CheckedListing, ListingLabel, PolicyHints, TextPipe, UserCard],
  template: `@if (thing().listing; as listing) {
      <entity-listing-label [listing]="listing" />
      <operations-policy-hints [hints]="hints()" />
      <operations-checked-listing [listing]="listing" [hints]="hints()" />
    }
    @if (thing().person; as person) {
      <entity-user-card
        [user]="person"
        [link]="canOpen() ? 'operations/people/person/' + person.id : undefined"
      />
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
  private readonly permissions = inject(Permissions);
  readonly thing = input.required<Thing>();

  private readonly rules = inject(ModerationStore).rules();
  protected readonly hints = computed(() => {
    const { listing } = this.thing();
    const rules = this.rules.hasValue()
      ? this.rules.value()
      : HOUSE_RULES_DEFAULTS;
    return listing ? hintsFor(listing, rules) : [];
  });
  protected readonly canOpen = computed(() =>
    this.permissions.can('operations.people.view'),
  );
}
