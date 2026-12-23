import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Form } from '@marketplace/entities/form/model';

/** The numbers of all forms together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-form-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './form-figures.html',
  styleUrl: './form-figures.scss',
})
export class FormFigures {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly most = computed(() =>
    this.figure(
      this.forms().map((one) => one.most),
      undefined,
    ),
  );
  protected readonly answers = computed(() =>
    this.figure(
      this.forms().map((one) => one.answers),
      undefined,
    ),
  );
  protected readonly opened = computed(() =>
    this.figure(
      this.forms().map((one) => one.opened),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
