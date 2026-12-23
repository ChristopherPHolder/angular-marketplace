import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormTitlePipe } from '../form-title-pipe';

/** Up to four forms next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-form-comparison',
  imports: [DatePipe, FormTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-comparison.html',
  styleUrl: './form-comparison.scss',
})
export class FormComparison {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.forms()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.forms().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    most: [...this.compared()].sort((a, b) => (b.most ?? 0) - (a.most ?? 0))[0]
      ?.id,
    answers: [...this.compared()].sort(
      (a, b) => (b.answers ?? 0) - (a.answers ?? 0),
    )[0]?.id,
    opened: [...this.compared()].sort(
      (a, b) => (b.opened ?? 0) - (a.opened ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Form): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;
}
