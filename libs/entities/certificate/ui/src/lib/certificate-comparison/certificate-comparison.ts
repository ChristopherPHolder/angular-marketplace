import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Up to four certificates next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-certificate-comparison',
  imports: [CertificateTitlePipe, DatePipe, MarketLink, TextPipe],
  templateUrl: './certificate-comparison.html',
  styleUrl: './certificate-comparison.scss',
})
export class CertificateComparison {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.certificates()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.certificates().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Certificate): boolean {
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
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;
}
