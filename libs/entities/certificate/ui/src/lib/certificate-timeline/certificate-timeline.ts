import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Certificates in the order of issued, month by month. */
@Component({
  selector: 'entity-certificate-timeline',
  imports: [CertificateTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './certificate-timeline.html',
  styleUrl: './certificate-timeline.scss',
})
export class CertificateTimeline {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.certificates()
      .filter((one) => one.issuedAt)
      .sort((a, b) => (a.issuedAt ?? '').localeCompare(b.issuedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Certificate[]>();
    for (const one of dated) {
      const month = (one.issuedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;
}
