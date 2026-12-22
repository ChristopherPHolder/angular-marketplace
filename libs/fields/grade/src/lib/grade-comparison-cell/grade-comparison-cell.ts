import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readGrade, scaleOf } from '../grade';

/** Next to other listings: dots show at once which one is better. */
@Component({
  selector: 'field-grade-comparison-cell',
  imports: [TextPipe],
  template: `
    @if (value(); as grade) {
      {{ grade | text }}
      <span class="dots" aria-hidden="true">
        @for (step of steps(); track $index) {
          <span [class.filled]="step"></span>
        }
      </span>
    }
  `,
  styles: `
    .dots {
      display: flex;
      gap: var(--space);
      margin-block-start: var(--space);
    }
    .dots span {
      inline-size: 8px;
      block-size: 8px;
      border: 1px solid var(--color-text-muted);
      border-radius: 50%;
    }
    .dots .filled {
      border-color: var(--color-primary);
      background: var(--color-primary);
    }
  `,
})
export class GradeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });

  /** All filled for the best grade, one for the lowest. */
  protected readonly steps = computed(() => {
    const scale = scaleOf(this.attribute());
    const place = scale.indexOf(this.value() ?? '');
    return place < 0
      ? []
      : scale.map((_, index) => index < scale.length - place);
  });
}
