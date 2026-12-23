import {
  CertificateCard,
  CertificateHighlight,
  CertificateInspector,
  CertificateLabel,
  CertificateRow,
  CertificateTile,
  CertificateWays,
} from '@marketplace/entities/certificate/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws certificates. */
export const certificateViews: RecordViews = {
  input: 'certificate',
  inputs: 'certificates',
  ways: CertificateWays,
  row: CertificateRow,
  card: CertificateCard,
  label: CertificateLabel,
  inspector: CertificateInspector,
  looks: [
    CertificateLabel,
    CertificateHighlight,
    CertificateCard,
    CertificateTile,
  ],
};
