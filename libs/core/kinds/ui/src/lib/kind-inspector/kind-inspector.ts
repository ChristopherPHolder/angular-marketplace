import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { Kind, Thing, waysToSeeOne } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { KindActivity } from '../kind-activity/kind-activity';
import { KindDetailPanel } from '../kind-detail-panel/kind-detail-panel';
import { KindFlow } from '../kind-flow/kind-flow';
import { KindPrintSheet } from '../kind-print-sheet/kind-print-sheet';
import { KindQuickEdit } from '../kind-quick-edit/kind-quick-edit';

/** More ways to look at one. Nothing is open, or downloaded, until somebody asks. */
@Component({
  selector: 'core-kind-inspector',
  imports: [
    KindActivity,
    KindDetailPanel,
    KindFlow,
    KindPrintSheet,
    KindQuickEdit,
    TextPipe,
  ],
  templateUrl: './kind-inspector.html',
  styleUrl: './kind-inspector.scss',
})
export class KindInspector<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<T>>();

  protected readonly ways = computed(() =>
    waysToSeeOne(this.kind()).filter(
      ({ name }) => name !== 'quick-edit' || this.editable(),
    ),
  );
  protected readonly way = signal('');
}
