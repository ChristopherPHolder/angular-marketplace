import { Component, computed, inject } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Badge } from '@marketplace/design-system/badge';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OverviewStore } from '@marketplace/selling/overview/data-access';
import { ToDoListOptions, readToDoListOptions } from '../to-do-list-options';

/** The work of a seller in a few lines, for the side of any page. */
@Component({
  selector: 'selling-to-do-list-widget',
  imports: [Badge, LoadingState, MarketLink, NumberPipe, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (tasks(); as open) {
      <ul>
        @for (task of open; track task.kind) {
          <li>
            <a
              [coreMarketLink]="task.path"
              [marketLinkParams]="task.params ?? {}"
            >
              {{ task.label | text }}
              <ds-badge [tone]="task.isUrgent ? 'warning' : 'neutral'">{{
                task.count | number
              }}</ds-badge>
            </a>
          </li>
        } @empty {
          <li>{{ 'All done' | text }}</li>
        }
      </ul>
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.25rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      min-block-size: 44px;
      color: inherit;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && tasks()?.length === 0`,
  },
})
export class ToDoListWidget {
  private readonly widget = injectWidget<ToDoListOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readToDoListOptions(this.widget.options);
  private readonly all = inject(OverviewStore).tasks();
  protected readonly tasks = computed(() =>
    this.all()?.filter(({ isUrgent }) => isUrgent || !this.options.onlyUrgent),
  );
}
