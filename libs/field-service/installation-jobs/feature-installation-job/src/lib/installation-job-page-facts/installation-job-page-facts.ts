import { Component, input } from '@angular/core';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';

/** What helps to decide, without what the page says anyway. */
@Component({
  selector: 'field-service-installation-job-page-facts',
  imports: [ChoicePipe, TextPipe],
  templateUrl: './installation-job-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class InstallationJobPageFacts {
  readonly task = input.required<Task>();
  protected readonly kindOptions = TASK_KIND_OPTIONS;
  protected readonly priorityOptions = TASK_PRIORITY_OPTIONS;
  protected readonly aboutKindOptions = TASK_ABOUT_KIND_OPTIONS;
}
