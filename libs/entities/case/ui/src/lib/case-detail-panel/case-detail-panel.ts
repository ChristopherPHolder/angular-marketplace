import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';

import { CaseTitlePipe } from '../case-title-pipe';

/** Everything about one case beside a list, in groups that fold. */
@Component({
  selector: 'entity-case-detail-panel',
  imports: [CaseTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './case-detail-panel.html',
  styleUrl: './case-detail-panel.scss',
})
export class CaseDetailPanel {
  readonly case = input.required<Case>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CASE_TOPIC_OPTIONS = CASE_TOPIC_OPTIONS;
  protected readonly CASE_PRIORITY_OPTIONS = CASE_PRIORITY_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.case().id);
    this.copied.set(true);
  }
}
