import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';

import { RecallTitlePipe } from '../recall-title-pipe';

/** Everything about one recall beside a list, in groups that fold. */
@Component({
  selector: 'entity-recall-detail-panel',
  imports: [DatePipe, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-detail-panel.html',
  styleUrl: './recall-detail-panel.scss',
})
export class RecallDetailPanel {
  readonly recall = input.required<Recall>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.recall().id);
    this.copied.set(true);
  }
}
