import { Component, computed, input, signal } from '@angular/core';
import { Kind, Thing, valueOf } from '@marketplace/core/kinds/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

/** What happened to one and what is still ahead, from its dates. */
@Component({
  selector: 'core-kind-activity',
  imports: [DatePipe, NumberPipe, TextPipe],
  templateUrl: './kind-activity.html',
  styleUrl: './kind-activity.scss',
})
export class KindActivity<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = this.kind()
      .fields.filter(({ kind }) => kind === 'date')
      .map(({ label, name }) => ({
        label,
        at: valueOf(this.one(), name) as string | undefined,
      }))
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
