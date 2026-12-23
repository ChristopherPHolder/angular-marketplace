import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Workflow } from '@marketplace/entities/workflow/model';
import { WorkflowTitlePipe } from '@marketplace/entities/workflow/ui';

/** Tells one of the workflows from the others. */
@Component({
  selector: 'automation-assistants-at-work-page-item',
  imports: [Icon, WorkflowTitlePipe],
  template: `<span class="mark"><ds-icon name="workflow" [size]="20" /></span>
    <div>
      <strong>{{ workflow() | workflowTitle }}</strong>
      <small>
        <span>{{ workflow().ownerName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class AssistantsAtWorkPageItem {
  readonly workflow = input.required<Workflow>();
}
