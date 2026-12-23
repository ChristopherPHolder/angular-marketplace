import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import {
  HANDOVER_POINTS,
  PointResult,
} from '@marketplace/orders/handover/util';

type Results = Readonly<Record<string, PointResult>>;

/** Point by point: fine, not fine, or not there because it has none. */
@Component({
  selector: 'orders-handover-points',
  imports: [Radio, RadioOption, TextPipe],
  template: `@for (group of groups; track group.name) {
    <section>
      <h2>{{ group.name | text }}</h2>
      <ul>
        @for (point of group.points; track point.id) {
          <li>
            <div>
              <strong>{{ point.label | text }}</strong>
              @if (point.hint; as hint) {
                <small>{{ hint | text }}</small>
              }
            </div>
            <ds-radio
              orientation="horizontal"
              [label]="point.label | text"
              [value]="results()[point.id] ?? ''"
              (valueChange)="answer(point.id, $event)"
            >
              @for (one of answers; track one.value) {
                <ds-radio-option [value]="one.value">{{
                  one.label | text
                }}</ds-radio-option>
              }
            </ds-radio>
          </li>
        }
      </ul>
    </section>
  }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
    @container (inline-size > 40rem) {
      li {
        grid-template-columns: 1fr auto;
        align-items: center;
      }
    }
  `,
})
export class HandoverPoints {
  readonly results = input.required<Results>();
  readonly resultsChange = output<Results>();

  protected readonly groups = HANDOVER_POINTS;
  protected readonly answers: readonly {
    readonly value: PointResult;
    readonly label: string;
  }[] = [
    { value: 'fine', label: 'Fine' },
    { value: 'wrong', label: 'Not fine' },
    { value: 'none', label: 'Has none' },
  ];

  protected answer(id: string, value: string): void {
    const result = this.answers.find((one) => one.value === value)?.value;
    if (result) this.resultsChange.emit({ ...this.results(), [id]: result });
  }
}
