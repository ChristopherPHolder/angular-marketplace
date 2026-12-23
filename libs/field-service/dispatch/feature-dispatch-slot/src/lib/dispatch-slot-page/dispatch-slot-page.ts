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
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import { DispatchSlotPageFacts } from '../dispatch-slot-page-facts/dispatch-slot-page-facts';
import { DispatchSlotPageStory } from '../dispatch-slot-page-story/dispatch-slot-page-story';

/** Stops, times and technician. */
@Component({
  selector: 'field-service-dispatch-slot-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DispatchSlotPageFacts,
    DispatchSlotPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    RouteHighlight,
    RouteInspector,
    RouteLabel,
    RouteTile,
    RouteTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './dispatch-slot-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DispatchSlotPage {
  private readonly store = inject(DispatchStore);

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
        title: route ? routeTitle(route) : 'Dispatch slot',
        description: 'Stops, times and technician.',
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
