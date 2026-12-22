import { Component, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { Edge } from '@marketplace/venues/halls/util';

const EDGES: readonly { readonly edge: Edge; readonly label: string }[] = [
  { edge: 'left', label: 'Left edges' },
  { edge: 'middle', label: 'Middles across' },
  { edge: 'right', label: 'Right edges' },
  { edge: 'top', label: 'Top edges' },
  { edge: 'center', label: 'Middles down' },
  { edge: 'bottom', label: 'Bottom edges' },
];

/** Several things at once: in one line, and with the same room between them. */
@Component({
  selector: 'venues-several-settings',
  imports: [Button, TextPipe],
  template: `
    <h4>{{ 'Put them in one line' | text }}</h4>
    <div>
      @for (one of edges; track one.edge) {
        <button
          dsButton
          type="button"
          variant="secondary"
          size="small"
          (click)="draft.align(one.edge)"
        >
          {{ one.label | text }}
        </button>
      }
    </div>
    @if (draft.chosen().size > 2) {
      <h4>{{ 'The same room between them' | text }}</h4>
      <div>
        <button
          dsButton
          type="button"
          variant="secondary"
          size="small"
          (click)="draft.spread('across')"
        >
          {{ 'Across' | text }}
        </button>
        <button
          dsButton
          type="button"
          variant="secondary"
          size="small"
          (click)="draft.spread('down')"
        >
          {{ 'Down' | text }}
        </button>
      </div>
    }
  `,
  styles: `
    h4 {
      margin: 0 0 calc(var(--space) * 2);
      font-size: 0.875rem;
    }

    div {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SeveralSettings {
  protected readonly draft = inject(PlanDraft);
  protected readonly edges = EDGES;
}
