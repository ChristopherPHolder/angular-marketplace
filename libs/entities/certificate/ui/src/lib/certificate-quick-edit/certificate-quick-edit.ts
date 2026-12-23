import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';

/** The few things about one certificate that change often, without its whole form. */
@Component({
  selector: 'entity-certificate-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './certificate-quick-edit.html',
  styleUrl: './certificate-quick-edit.scss',
})
export class CertificateQuickEdit {
  readonly certificate = input.required<Certificate>();
  /** Only what was changed. */
  readonly saved = output<Partial<Certificate>>();

  private readonly start = computed(() => ({
    title: this.certificate().title ?? '',
    kind: this.certificate().kind ?? '',
    holder: this.certificate().holder ?? '',
    issuer: this.certificate().issuer ?? '',
    issuedAt: (this.certificate().issuedAt ?? '').slice(0, 10),
    expiresAt: (this.certificate().expiresAt ?? '').slice(0, 10),
    fileName: this.certificate().fileName ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      title: String(draft['title']),
      kind: draft['kind'] as Certificate['kind'],
      holder: String(draft['holder']),
      issuer: String(draft['issuer']),
      issuedAt: String(draft['issuedAt']),
      expiresAt: String(draft['expiresAt']),
      fileName: String(draft['fileName']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
