import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PROJECT_STATUSES,
  Project,
  ProjectStatus,
} from '@marketplace/entities/project/model';

const WAY: readonly ProjectStatus[] = ['planned', 'running', 'done'];

/** What there is to know about this project. */
@Component({
  selector: 'projects-project-template-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="project().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (project().summary; as summary) {
      <section>
        <h2>{{ 'About' | text }}</h2>
        <p>{{ summary }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ProjectTemplatePageStory {
  readonly project = input.required<Project>();

  protected readonly statuses = PROJECT_STATUSES;
  protected readonly way = WAY;
}
