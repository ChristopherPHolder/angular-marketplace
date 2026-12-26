import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  Thing,
  dateField,
  groupedBy,
  datedBy,
  tellingFields,
} from '@marketplace/core/kinds/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { KindValuePipe } from '../kind-value-pipe';
import { ThingsPipe } from '../things-pipe';

/** In the order of their dates, month by month. */
@Component({
  selector: 'core-kind-timeline',
  imports: [
    DatePipe,
    KindName,
    KindValuePipe,
    NumberPipe,
    TextPipe,
    ThingsPipe,
  ],
  templateUrl: './kind-timeline.html',
  styleUrl: './kind-timeline.scss',
})
export class KindTimeline<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly field = computed(() => dateField(this.kind()));
  protected readonly facts = computed(() =>
    tellingFields(this.kind(), 4)
      .filter((field) => field !== this.field() && field.kind !== 'text')
      .slice(0, 3),
  );
  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = [...datedBy(this.all(), this.field())];
    if (!this.oldestFirst()) dated.reverse();
    return groupedBy(dated, ({ at }) => at.slice(0, 7)).map(({ key, all }) => ({
      key: `${key}-01`,
      all,
    }));
  });
}
