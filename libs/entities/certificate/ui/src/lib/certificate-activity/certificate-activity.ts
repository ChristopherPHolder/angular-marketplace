import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Certificate } from '@marketplace/entities/certificate/model';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** What happened to one certificate and what is still ahead, from its dates. */
@Component({
  selector: 'entity-certificate-activity',
  imports: [CertificateTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './certificate-activity.html',
  styleUrl: './certificate-activity.scss',
})
export class CertificateActivity {
  readonly certificate = input.required<Certificate>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Issued', at: this.certificate().issuedAt },
      { label: 'Expires', at: this.certificate().expiresAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
