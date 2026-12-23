import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProjectRow } from '@marketplace/entities/project/ui';
import { HomeStore } from '@marketplace/projects/home/data-access';
import {
  MyProjectsOptions,
  readMyProjectsOptions,
} from '../my-projects-options';

/** The projects that are yours. */
@Component({
  selector: 'projects-my-projects-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, ProjectRow, TextPipe],
  templateUrl: './my-projects-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((projects.hasValue() && !projects.value().items.length))`,
  },
})
export class MyProjectsWidget {
  private readonly widget = injectWidget<MyProjectsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  protected readonly options = readMyProjectsOptions(this.widget.options);
  protected readonly projects = this.store.list(() => ({
    sort: 'dueAt',
    filters: { ownerId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
