import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { hasRightCheckDigit, kindOfBarcode, readBarcode } from '../barcode';
import { BarcodeStripes } from '../barcode-stripes/barcode-stripes';

/** Barcode on the page of a listing. */
@Component({
  selector: 'field-barcode-display',
  imports: [Badge, BarcodeStripes, TextPipe],
  template: `
    @if (value(); as digits) {
      @if (isRight()) {
        <field-barcode-stripes [digits]="digits" />
      }
      <code>{{ digits }}</code>
      <span class="kind">{{ kind() }}</span>
      @if (!isRight()) {
        <ds-badge tone="warning">{{
          'There is a mistake in it' | text
        }}</ds-badge>
      }
    }
  `,
  styles: `
    .kind {
      margin-inline: calc(var(--space) * 2);
      color: var(--color-text-muted);
    }
  `,
})
export class BarcodeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readBarcode,
  });

  protected readonly isRight = computed(() =>
    hasRightCheckDigit(this.value() ?? ''),
  );
  protected readonly kind = computed(() => kindOfBarcode(this.value() ?? ''));
}
