import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { Choices, readChosenOrFlag } from '@marketplace/fields/shared';
import { isSpot } from '../place';

/** Place beside the search results. */
@Component({
  selector: 'field-place-filter',
  imports: [Choices, Switch, TextPipe],
  templateUrl: './place-filter.html',
})
export class PlaceFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | true, unknown>([], {
    transform: readChosenOrFlag,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly isExact = computed(() =>
    isSpot(this.attribute().settings),
  );
  protected readonly chosen = computed(() => {
    const value = this.value();
    return value === true ? [] : value;
  });
}
