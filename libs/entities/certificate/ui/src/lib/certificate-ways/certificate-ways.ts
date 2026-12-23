import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Certificate } from '@marketplace/entities/certificate/model';

import { CertificateBoard } from '../certificate-board/certificate-board';
import { CertificateMonth } from '../certificate-month/certificate-month';
import { CertificateTimeline } from '../certificate-timeline/certificate-timeline';
import { CertificateComparison } from '../certificate-comparison/certificate-comparison';
import { CertificateBreakdown } from '../certificate-breakdown/certificate-breakdown';
import { CertificateListSheet } from '../certificate-list-sheet/certificate-list-sheet';
import { CertificateBulk } from '../certificate-bulk/certificate-bulk';

/** The certificates of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-certificate-ways',
  imports: [
    CertificateBoard,
    CertificateBreakdown,
    CertificateBulk,
    CertificateComparison,
    CertificateListSheet,
    CertificateMonth,
    CertificateTimeline,
    TextPipe,
  ],
  templateUrl: './certificate-ways.html',
  styleUrl: './certificate-ways.scss',
})
export class CertificateWays {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Certificate['status'];
  }>();

  protected readonly way = signal('list');
}
