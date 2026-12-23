import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Workflow } from '@marketplace/entities/workflow/model';
import { WorkflowTitlePipe } from '@marketplace/entities/workflow/ui';

/** Tells one of the workflows from the others. */
@Component({
  selector: 'automation-workflow-templates-page-item',
  imports: [Icon, MarketLink, WorkflowTitlePipe],
  template: `<span class="mark"><ds-icon name="workflow" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'automation/templates/workflow-template/' + workflow().id
        "
        >{{ workflow() | workflowTitle }}</a
      >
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
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class WorkflowTemplatesPageItem {
  readonly workflow = input.required<Workflow>();
}
