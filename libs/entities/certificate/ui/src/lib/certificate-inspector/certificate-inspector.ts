import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Certificate } from '@marketplace/entities/certificate/model';

import { CertificateDetailPanel } from '../certificate-detail-panel/certificate-detail-panel';
import { CertificatePrintSheet } from '../certificate-print-sheet/certificate-print-sheet';
import { CertificateQuickEdit } from '../certificate-quick-edit/certificate-quick-edit';
import { CertificateActivity } from '../certificate-activity/certificate-activity';
import { CertificateFlow } from '../certificate-flow/certificate-flow';

/** More ways to look at one certificate. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-certificate-inspector',
  imports: [
    CertificateActivity,
    CertificateDetailPanel,
    CertificateFlow,
    CertificatePrintSheet,
    CertificateQuickEdit,
    TextPipe,
  ],
  templateUrl: './certificate-inspector.html',
  styleUrl: './certificate-inspector.scss',
})
export class CertificateInspector {
  readonly certificate = input.required<Certificate>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Certificate>>();

  protected readonly way = signal('');
}
