import { Component, computed, input, model } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  Finding,
  URGENCIES,
  sortFindings,
} from '@marketplace/services/inspections/util';

/** What was found in words: how soon it matters, and what a repair costs. */
@Component({
  selector: 'services-finding-list',
  imports: [AmountPipe, Badge, TextPipe],
  template: `
    <ol>
      @for (finding of sorted(); track finding.id) {
        <li [class.selected]="finding.id === selected()">
          <button
            type="button"
            [attr.aria-pressed]="finding.id === selected()"
            (click)="select(finding.id)"
          >
            <span class="number">{{ $index + 1 }}</span>
            {{ finding.title | text }}
          </button>
          <ds-badge size="small" [tone]="finding.urgency.tone">{{
            finding.urgency.label | text
          }}</ds-badge>
          <p>{{ finding.text | text }}</p>
          <span class="cost">{{ finding.cost | amount: 'money' }}</span>
        </li>
      }
    </ol>
  `,
  styleUrl: './finding-list.scss',
})
export class FindingList {
  readonly findings = input.required<readonly Finding[]>();
  /** The id of the finding somebody looks at. */
  readonly selected = model('');

  protected readonly sorted = computed(() =>
    sortFindings(this.findings()).map((finding) => ({
      ...finding,
      urgency:
        URGENCIES.find(({ value }) => value === finding.urgency) ??
        URGENCIES[2],
    })),
  );

  protected select(id: string): void {
    this.selected.set(this.selected() === id ? '' : id);
  }
}
