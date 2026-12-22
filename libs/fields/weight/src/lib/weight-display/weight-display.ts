import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { InOtherUnitsPipe } from '../in-other-units-pipe';
import { Weight, complete, needsTwoPeople, readWeight } from '../weight';
import { WeightPipe } from '../weight-pipe';

/** Weight on the page of a listing. */
@Component({
  selector: 'field-weight-display',
  imports: [Badge, InOtherUnitsPipe, TextPipe, WeightPipe],
  template: `
    {{ value() | weight: attribute().unit }}
    @if (value(); as weight) {
      <span class="other">({{ weight | inOtherUnits: attribute().unit }})</span>
    }
    @if (isHeavy()) {
      <ds-badge tone="warning">{{
        'Takes two people to carry' | text
      }}</ds-badge>
    }
  `,
  styles: `
    .other {
      color: var(--color-text-muted);
    }
  `,
})
export class WeightDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Weight | undefined, unknown>(undefined, {
    transform: readWeight,
  });

  protected readonly isHeavy = computed(() => {
    const weight = this.value();
    return weight && needsTwoPeople(complete(weight, this.attribute().unit));
  });
}
