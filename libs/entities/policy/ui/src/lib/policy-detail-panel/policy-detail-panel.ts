import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** Everything about one policy beside a list, in groups that fold. */
@Component({
  selector: 'entity-policy-detail-panel',
  imports: [DatePipe, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-detail-panel.html',
  styleUrl: './policy-detail-panel.scss',
})
export class PolicyDetailPanel {
  readonly policy = input.required<Policy>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.policy().id);
    this.copied.set(true);
  }
}
