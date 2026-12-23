import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

/** The numbers of all messages together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-message-template-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './message-template-figures.html',
  styleUrl: './message-template-figures.scss',
})
export class MessageTemplateFigures {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sent = computed(() =>
    this.figure(
      this.messageTemplates().map((one) => one.sent),
      undefined,
    ),
  );
  protected readonly opened = computed(() =>
    this.figure(
      this.messageTemplates().map((one) => one.opened),
      undefined,
    ),
  );
  protected readonly clicked = computed(() =>
    this.figure(
      this.messageTemplates().map((one) => one.clicked),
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
