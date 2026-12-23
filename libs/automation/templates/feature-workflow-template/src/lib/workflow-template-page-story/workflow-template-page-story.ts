import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Workflow } from '@marketplace/entities/workflow/model';

/** What there is to know about this workflow. */
@Component({
  selector: 'automation-workflow-template-page-story',
  imports: [TextPipe],
  template: `@if (workflow().purpose; as purpose) {
    <section>
      <h2>{{ 'What it is for' | text }}</h2>
      <p>{{ purpose }}</p>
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
export class WorkflowTemplatePageStory {
  readonly workflow = input.required<Workflow>();
}
