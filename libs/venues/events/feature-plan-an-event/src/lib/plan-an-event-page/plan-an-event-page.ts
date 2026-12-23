import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { EventFacts, EventFactsValue } from '@marketplace/venues/events/ui';

/**
 * Plans an event, or another evening of one: `?like=demo:5` starts with
 * everything that one has, also its prices.
 */
@Component({
  selector: 'venues-plan-an-event-page',
  imports: [
    Alert,
    EventFacts,
    LoadFailure,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
  ],
  template: `
    <core-page-layout page="venues/events/plan-an-event">
      <ng-template coreSlot="main">
        <core-page-heading
          heading="Plan an event"
          intro="What it is, where and when. Prices come afterwards."
        />
        @if (!canManage()) {
          <ds-alert>{{
            'Planning an event takes another role.' | text
          }}</ds-alert>
        } @else if (halls.hasValue() && (!like() || model.hasValue())) {
          @if (model.hasValue()) {
            <ds-alert>{{
              'It starts with everything “{title}” has, also its prices. Choose another day.'
                | text: { title: model.value().title }
            }}</ds-alert>
          }
          @if (planning.problem(); as problem) {
            <ds-alert tone="danger">{{ problem | text }}</ds-alert>
          }
          <venues-event-facts
            [isCopy]="true"
            submitLabel="Plan it"
            [event]="model.value()"
            [halls]="halls.value().items"
            [others]="others.hasValue() ? others.value().items : []"
            [typed]="typed()"
            [busy]="planning.isBusy()"
            (values)="typed.set($event)"
            (submitted)="plan($event)"
          />
        } @else if (halls.error() ?? model.error(); as error) {
          <core-load-failure
            [error]="error"
            (retry)="halls.reload(); model.reload()"
          />
        } @else {
          <ds-skeleton shape="block" height="60vh" />
        }
      </ng-template>
    </core-page-layout>
  `,
  styles: `
    ds-alert {
      display: block;
      margin-block-end: calc(var(--space) * 4);
    }

    venues-event-facts {
      max-inline-size: 40rem;
    }
  `,
})
export class PlanAnEventPage {
  private readonly store = inject(EventsStore);
  private readonly navigation = inject(Navigation);
  private readonly permissions = inject(Permissions);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });

  protected readonly like = computed(
    () => this.query().get('like') ?? undefined,
  );
  protected readonly model = this.store.one(this.like);
  protected readonly halls = this.store.openHalls();
  protected readonly typed = signal<FormValues>({});
  protected readonly others = this.store.around(() => {
    const { venueId, day } = this.typed();
    const place = venueId || this.model.value()?.venueId;
    return place && day
      ? { venueId: String(place), day: String(day) }
      : undefined;
  });
  protected readonly planning = new Attempt();
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.events.manage'),
  );

  constructor() {
    describePage(() => ({
      title: 'Plan an event',
      description: 'What it is, where and when.',
      isPrivate: true,
    }));
  }

  protected plan(facts: EventFactsValue): Promise<boolean> {
    return this.planning.run(async () => {
      const like = this.model.value();
      const { id } = await this.store.create({
        ...facts,
        // Prices belong to the places of one hall.
        zones: like?.venueId === facts.venueId ? like.zones : [],
        picture: like?.picture,
      });
      await this.navigation.open(`venues/events/event-page/${id}`);
    });
  }
}
