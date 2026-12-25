import { KindViews } from '@marketplace/core/kinds/util';
import {
  Certificate,
  CERTIFICATE_KIND,
} from '@marketplace/entities/certificate/model';
import { CertificateHighlight } from './certificate-highlight/certificate-highlight';

/** What only certificates have, for the views and pages that all kinds share. */
export const CERTIFICATE_VIEWS: KindViews<Certificate> = {
  kind: CERTIFICATE_KIND,
  highlight: CertificateHighlight,
};
