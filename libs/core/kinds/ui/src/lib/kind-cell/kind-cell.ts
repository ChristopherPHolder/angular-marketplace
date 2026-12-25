import { Component, computed, input } from '@angular/core';
import {
  Kind,
  KindField,
  Thing,
  isKnown,
  valueOf,
} from '@marketplace/core/kinds/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { KindLabel } from '../kind-label/kind-label';
import { KindValuePipe } from '../kind-value-pipe';

/** What stands in a field, in a table or a list of facts. What it leads to has its name there. */
@Component({
  selector: 'core-kind-cell',
  imports: [KindLabel, KindValuePipe, Link, MarketLink],
  templateUrl: './kind-cell.html',
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class KindCell<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();
  readonly field = input.required<KindField>();

  protected readonly value = computed(() =>
    valueOf(this.one(), this.field().name),
  );
  protected readonly isThere = computed(() => isKnown(this.value()));
  /** Of what a reference leads to. */
  protected readonly name = computed(() => {
    const { nameField } = this.field();
    return nameField && String(valueOf(this.one(), nameField) ?? '');
  });
}
