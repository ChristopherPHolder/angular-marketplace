import { Component, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { chartColor } from '@marketplace/core/charts/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { PlaceState } from '@marketplace/design-system/hall-plan';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { PlaceHold } from '@marketplace/entities/venue-event/model';
import {
  EMPTY_HALL,
  groupFinder,
  placesBehind,
} from '@marketplace/toolkit/hall-plan';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { HallTexts, PlaceChooser } from '@marketplace/venues/halls/ui';
import { HoldsStore } from '@marketplace/venues/holds/data-access';
import {
  HoldFacts,
  addHold,
  changeHold,
  growHold,
  releaseHold,
  releasePlaces,
  soldPlaces,
} from '@marketplace/venues/holds/util';
import { HoldForm } from '../hold-form/hold-form';
import { HoldList } from '../hold-list/hold-list';

type Change = Parameters<HoldsStore['change']>[1];

/** Keeps places of an event for somebody. Every step is saved at once, before anybody buys them. */
@Component({
  selector: 'venues-hold-places-page',
  imports: [
    Alert,
    Button,
    Dialog,
    HoldForm,
    HoldList,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    PlaceChooser,
    Skeleton,
    Slot,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './hold-places-page.html',
  styleUrl: './hold-places-page.scss',
})
export class HoldPlacesPage {
  protected readonly id = injectRouteId();
  private readonly events = inject(EventsStore);
  private readonly store = inject(HoldsStore);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  private readonly hallTexts = inject(HallTexts);
  private readonly market = inject(MarketStore);

  protected readonly event = this.events.one(this.id);
  protected readonly hall = this.events.hall(() =>
    this.event.hasValue() ? this.event.value().venueId : undefined,
  );
  protected readonly plan = computed(() =>
    this.hall.hasValue() ? this.hall.value().plan : EMPTY_HALL,
  );
  protected readonly holds = computed(() =>
    this.event.hasValue() ? (this.event.value().holds ?? []) : [],
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.holds.manage'),
  );
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );

  protected readonly chosen = signal<readonly string[]>([]);
  /** Whether somebody says who the chosen places are for. */
  protected readonly isNaming = signal(false);
  protected readonly changed = signal<PlaceHold | undefined>(undefined);
  protected readonly working = new Attempt();
  protected readonly done = signal('');

  protected readonly colors = computed(() =>
    this.holds().map(({ id, places }, index) => ({
      id,
      places,
      color: chartColor(index),
    })),
  );
  protected readonly colorOf = computed(() => {
    const colors = new Map(this.colors().map(({ id, color }) => [id, color]));
    return (id: string) => colors.get(id);
  });
  protected readonly states = computed(() => {
    const unavailable = this.event.hasValue()
      ? this.event.value().unavailable
      : [];
    return new Map(
      soldPlaces(this.plan(), unavailable, this.holds()).map(
        (id): [string, PlaceState] => [id, 'taken'],
      ),
    );
  });
  private readonly holdOf = computed(() => groupFinder(this.holds()));
  protected readonly hasHeldOnes = computed(() =>
    this.chosen().some((id) => this.holdOf()(id)),
  );
  protected readonly textOf = computed(() => {
    const [plan, states, holdOf] = [this.plan(), this.states(), this.holdOf()];
    return (id: string) => {
      const hold = holdOf(id);
      const state = hold
        ? this.texts.text('Held for {name}', { name: hold.name })
        : this.texts.text(states.has(id) ? 'Sold or in a basket' : 'Free');
      return `${this.hallTexts.nameOf(plan, id)} · ${state}`;
    };
  });

  constructor() {
    describePage(() => ({
      title: this.event.hasValue()
        ? `${this.event.value().title}: ${this.texts.text('Held places')}`
        : 'Held places',
      description: 'Choose places, and say for whom and until when.',
      isPrivate: true,
    }));
  }

  protected show({ places }: PlaceHold): void {
    this.chosen.set(placesBehind(this.plan(), places));
  }

  protected async hold(facts: HoldFacts): Promise<void> {
    const isDone = await this.change('They are held.', (holds) =>
      addHold(this.plan(), holds, facts, this.chosen()),
    );
    if (isDone) this.isNaming.set(false);
  }

  protected grow({ id }: PlaceHold): Promise<boolean> {
    return this.change('They are held.', (holds) =>
      growHold(this.plan(), holds, id, this.chosen()),
    );
  }

  protected releaseChosen(): Promise<boolean> {
    return this.change('Everybody can buy them again.', (holds) =>
      releasePlaces(this.plan(), holds, this.chosen()),
    );
  }

  protected release({ id }: PlaceHold): Promise<boolean> {
    return this.change('Everybody can buy them again.', (holds) =>
      releaseHold(holds, id),
    );
  }

  protected async keep(facts: HoldFacts): Promise<void> {
    const id = this.changed()?.id;
    if (id === undefined) return;
    const isDone = await this.change('It is changed.', (holds) =>
      changeHold(holds, id, facts),
    );
    if (isDone) this.changed.set(undefined);
  }

  private async change(done: string, change: Change): Promise<boolean> {
    this.done.set('');
    const isDone = await this.working.run(() =>
      this.store.change(this.id(), change),
    );
    if (isDone) {
      this.chosen.set([]);
      this.done.set(done);
    } else {
      // Most likely somebody was quicker. Show what is really free.
      this.event.reload();
    }
    return isDone;
  }
}
