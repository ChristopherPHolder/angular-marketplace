import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  KindFieldType,
  Thing,
  fieldsWithNames,
  isKnown,
  valueOf,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { KindValuePipe } from '../kind-value-pipe';

const GROUPS: readonly {
  readonly label: string;
  readonly kinds: readonly KindFieldType[];
}[] = [
  { label: 'About', kinds: ['text', 'long-text', 'list'] },
  {
    label: 'Numbers',
    kinds: ['number', 'money', 'rating', 'percentage', 'flag'],
  },
  { label: 'Kind and dates', kinds: ['choice', 'date'] },
];

/** Everything about one beside a list, in groups that fold. */
@Component({
  selector: 'core-kind-detail-panel',
  imports: [KindValuePipe, TextPipe],
  templateUrl: './kind-detail-panel.html',
  styleUrl: './kind-detail-panel.scss',
})
export class KindDetailPanel<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  protected readonly groups = computed(() => {
    const known = fieldsWithNames(this.kind()).filter(({ name }) =>
      isKnown(valueOf(this.one(), name)),
    );
    return GROUPS.map(({ label, kinds }) => ({
      label,
      fields: known.filter(({ kind }) => kinds.includes(kind)),
    })).filter(({ fields }) => fields.length);
  });
  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.one().id);
    this.copied.set(true);
  }
}
