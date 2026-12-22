import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import { depthOf, readGrade, scaleOf } from '../grade';

/** Grade on the page of a listing. */
@Component({
  selector: 'field-grade-display',
  imports: [Badge, TextPipe],
  template: `
    @if (value(); as grade) {
      <ds-badge [tone]="tone()">{{ grade | text }}</ds-badge>
      @if (place(); as place) {
        <span class="place">{{
          '{place} of {all}, 1 is the best'
            | text: { place, all: scale().length }
        }}</span>
      }
    }
  `,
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
  `,
})
export class GradeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });

  protected readonly scale = computed(() => scaleOf(this.attribute()));
  /** Nothing for a grade that isn't on the scale. */
  protected readonly place = computed(
    () => this.scale().indexOf(this.value() ?? '') + 1,
  );
  protected readonly tone = computed<BadgeTone>(() => {
    const depth = depthOf(this.value() ?? '', this.scale());
    if (depth === undefined) return 'neutral';
    if (depth < 0.5) return 'success';
    return depth < 1 ? 'neutral' : 'warning';
  });
}
