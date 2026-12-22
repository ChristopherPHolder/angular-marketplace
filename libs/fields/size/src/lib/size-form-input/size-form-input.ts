import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { readSize, sortSizes } from '../size';

/** Size in the sell form. */
@Component({
  selector: 'field-size-form-input',
  imports: [Input, SegmentedControl, SegmentedOption, TextPipe],
  template: `
    @if (sizes().length) {
      <ds-segmented-control
        [label]="attribute().label | text"
        [value]="value() ?? ''"
        (valueChange)="valueChange.emit($event)"
      >
        @for (size of sizes(); track size) {
          <ds-segmented-option [value]="size">{{ size }}</ds-segmented-option>
        }
      </ds-segmented-control>
    } @else {
      <input
        dsInput
        autocomplete="off"
        autocapitalize="characters"
        [attr.aria-label]="attribute().label | text"
        [required]="attribute().required ?? false"
        [value]="value() ?? ''"
        (valueChange)="valueChange.emit($event.trim() || undefined)"
      />
    }
  `,
  styles: `
    :host {
      display: block;
      overflow-x: auto;
    }
  `,
})
export class SizeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSize,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly sizes = computed(() =>
    sortSizes(this.attribute().options ?? []),
  );
}
