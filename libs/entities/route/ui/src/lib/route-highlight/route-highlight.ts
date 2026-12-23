import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Route, routeProgress } from '@marketplace/entities/route/model';

/** What people look for in a round. Every larger view has it in it. */
@Component({
  selector: 'entity-route-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './route-highlight.html',
  styleUrl: './route-highlight.scss',
})
export class RouteHighlight {
  readonly route = input.required<Route>();

  protected readonly progress = computed(() => routeProgress(this.route()));
}
