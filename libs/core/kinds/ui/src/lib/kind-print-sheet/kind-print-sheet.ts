import { Component, computed, input } from '@angular/core';
import {
  Kind,
  Thing,
  isComparable,
  isKnown,
  valueOf,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { KindLabel } from '../kind-label/kind-label';
import { KindValuePipe } from '../kind-value-pipe';

/** One of them on a sheet of paper, with room to sign. */
@Component({
  selector: 'core-kind-print-sheet',
  imports: [KindLabel, KindValuePipe, TextPipe],
  templateUrl: './kind-print-sheet.html',
  styleUrl: './kind-print-sheet.scss',
})
export class KindPrintSheet<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  private readonly known = computed(() =>
    this.kind().fields.filter(({ name }) => isKnown(valueOf(this.one(), name))),
  );
  protected readonly short = computed(() =>
    this.known().filter(
      (field) => isComparable(field) || field.kind === 'text',
    ),
  );
  protected readonly long = computed(() =>
    this.known().filter(({ kind }) => kind === 'long-text'),
  );

  protected print(): void {
    globalThis.print?.();
  }
}
