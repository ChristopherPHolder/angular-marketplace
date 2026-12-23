import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
  Certificate,
} from '@marketplace/entities/certificate/model';

/** How many certificates there are of each kind. */
@Component({
  selector: 'entity-certificate-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './certificate-breakdown.html',
  styleUrl: './certificate-breakdown.scss',
})
export class CertificateBreakdown {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? CERTIFICATE_STATUSES : CERTIFICATE_KIND_OPTIONS;
    const all = this.certificates();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
