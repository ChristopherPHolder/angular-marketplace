import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  KindField,
  Thing,
  isNumeric,
  numberOf,
  tellingFields,
  valueOf,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { KindValuePipe } from '../kind-value-pipe';
import { ThingsPipe } from '../things-pipe';

/** Up to four of them next to each other, with what differs and what is highest. */
@Component({
  selector: 'core-kind-comparison',
  imports: [KindName, KindValuePipe, TextPipe, ThingsPipe],
  templateUrl: './kind-comparison.html',
  styleUrl: './kind-comparison.scss',
})
export class KindComparison<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.all()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.all().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly rows = computed(() =>
    tellingFields(this.kind(), 10)
      .filter((field) => !this.onlyDifferent() || this.differs(field))
      .map((field) => ({ field, highest: this.highestIn(field) })),
  );

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  private differs({ name }: KindField): boolean {
    const values = this.compared().map((one) =>
      JSON.stringify(valueOf(one, name)),
    );
    return new Set(values).size > 1;
  }

  private highestIn(field: KindField): string | undefined {
    if (!isNumeric(field)) return undefined;
    return [...this.compared()].sort(
      (a, b) => numberOf(b, field) - numberOf(a, field),
    )[0]?.id;
  }
}
