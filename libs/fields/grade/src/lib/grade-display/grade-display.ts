import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import { depthOf, gradeOn, hasColours, readGrade, scaleOf } from '../grade';
import { GradeStep } from '../grade-step/grade-step';

/** Grade on the page of a listing. */
@Component({
  selector: 'field-grade-display',
  imports: [Badge, GradeStep, TextPipe],
  templateUrl: './grade-display.html',
  styles: `
    :host {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    .place {
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    div {
      display: grid;
      justify-items: start;
      gap: 2px;
      font-size: 0.875em;
    }
    field-grade-step:not(.own) {
      opacity: 0.55;
    }
    .own {
      font-size: 1.5em;
    }
  `,
})
export class GradeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });

  protected readonly isColoured = computed(() =>
    hasColours(this.attribute().settings),
  );
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  protected readonly grade = computed(() =>
    gradeOn(this.scale(), this.value()),
  );
  /** The scale as on a label. A grade it doesn't have still belongs there. */
  protected readonly label = computed(() => {
    const own = this.grade();
    return own && !this.scale().includes(own)
      ? [own, ...this.scale()]
      : this.scale();
  });
  /** Nothing for a grade that isn't on the scale. */
  protected readonly place = computed(
    () => this.scale().indexOf(this.grade() ?? '') + 1,
  );
  protected readonly tone = computed<BadgeTone>(() => {
    const depth = depthOf(this.grade() ?? '', this.scale());
    if (depth === undefined) return 'neutral';
    if (depth < 0.5) return 'success';
    return depth < 1 ? 'neutral' : 'warning';
  });
}
