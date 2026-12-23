import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** Everything about one release beside a list, in groups that fold. */
@Component({
  selector: 'entity-release-detail-panel',
  imports: [DatePipe, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-detail-panel.html',
  styleUrl: './release-detail-panel.scss',
})
export class ReleaseDetailPanel {
  readonly release = input.required<Release>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.release().id);
    this.copied.set(true);
  }
}
