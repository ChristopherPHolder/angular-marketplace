import { Component, booleanAttribute, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

export interface VoiceSearchFigure {
  readonly label: string;
  /** Ready to read, such as `€12.50`. */
  readonly value: string;
}

/** Amounts below each other, with the last one as their sum. */
@Component({
  selector: 'search-voice-search-figures',
  imports: [TextPipe],
  template: `<dl>
    @for (figure of figures(); track figure.label) {
      <div [class.sum]="$last && hasSum()">
        <dt>{{ figure.label | text }}</dt>
        <dd>{{ figure.value }}</dd>
      </div>
    }
  </dl>`,
  styles: `
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
    .sum {
      padding-block-start: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
      font-weight: 600;
    }
  `,
})
export class VoiceSearchFigures {
  readonly figures = input.required<readonly VoiceSearchFigure[]>();
  /** Whether the last one adds up the others. */
  readonly hasSum = input(false, { transform: booleanAttribute });
}
