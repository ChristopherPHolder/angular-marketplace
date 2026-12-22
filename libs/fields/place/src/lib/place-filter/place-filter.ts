import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';
import { isSpot } from '../place';

/** Place beside the search results. */
@Component({
  selector: 'field-place-filter',
  imports: [Checkbox, Input, Switch, TextPipe],
  templateUrl: './place-filter.html',
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
  `,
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

  protected toggle(option: string): void {
    const chosen = toggleItem(this.chosen(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  protected search(name: string): void {
    this.valueChange.emit(name.trim() ? [name.trim()] : undefined);
  }
}

function readChosenOrFlag(value: unknown): readonly string[] | true {
  return value === true || readChosen(value);
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
