import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Switch } from '@marketplace/design-system/switch';
import { Choices, readChosenOrFlag } from '@marketplace/fields/shared';
import { formatOf, readAs } from '../text';

/** Text beside the search results. */
@Component({
  selector: 'field-text-filter',
  imports: [Choices, Input, Switch, TextPipe],
  templateUrl: './text-filter.html',
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
  `,
})
export class TextFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | true, unknown>([], {
    transform: readChosenOrFlag,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly chosen = computed(() => {
    const value = this.value();
    return value === true ? [] : value;
  });

  /** Something people copy from somewhere, so only the whole of it counts. */
  protected searchCode(typed: string): void {
    const code = readAs(typed, 'code');
    this.valueChange.emit(code ? [code] : undefined);
  }
}
