import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Route,
  RouteStatus,
  routeTitle,
} from '@marketplace/entities/route/model';
import {
  RouteHighlight,
  RouteInspector,
  RouteLabel,
  RouteTile,
  RouteTitlePipe,
} from '@marketplace/entities/route/ui';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { RentalDeliveryPageFacts } from '../rental-delivery-page-facts/rental-delivery-page-facts';
import { RentalDeliveryPageStory } from '../rental-delivery-page-story/rental-delivery-page-story';

/** The stops, the times, and what is on board. */
@Component({
  selector: 'rentals-rental-delivery-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    RentalDeliveryPageFacts,
    RentalDeliveryPageStory,
    RouteHighlight,
    RouteInspector,
    RouteLabel,
    RouteTile,
    RouteTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './rental-delivery-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RentalDeliveryPage {
  private readonly store = inject(DeliveryRunsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly route = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.route.hasValue() ? this.store.steps(this.route.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const route = this.route.hasValue() ? this.route.value() : undefined;
      return {
        title: route ? routeTitle(route) : 'Rental delivery',
        description: 'The stops, the times, and what is on board.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: RouteStatus): Promise<void> {
    const route = this.route.value();
    if (!route) return;
    await this.moving.run(async () =>
      this.route.set(await this.store.move(route, status)),
    );
  }
  protected async save(changes: Partial<Route>): Promise<void> {
    const route = this.route.value();
    if (!route) return;
    await this.saving.run(async () =>
      this.route.set(await this.store.change(route.id, changes)),
    );
  }
}
