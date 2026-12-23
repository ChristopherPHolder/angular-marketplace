import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  Certificate,
  CertificateDraft,
} from '@marketplace/entities/certificate/model';

/** What a form about certificate starts with. */
export function certificateAnswers(certificate: Certificate): FormValues {
  return {
    title: certificate.title,
    kind: certificate.kind,
    holder: certificate.holder,
    issuer: certificate.issuer,
    issuedAt: certificate.issuedAt.slice(0, 10),
    expiresAt: certificate.expiresAt.slice(0, 10),
    fileName: certificate.fileName,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function certificateChangesFrom(
  values: FormValues,
): Partial<CertificateDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    kind: answers.choice('kind', 'safety'),
    holder: answers.text('holder'),
    issuer: answers.text('issuer'),
    issuedAt: answers.day('issuedAt'),
    expiresAt: answers.day('expiresAt'),
    fileName: answers.has('fileName') ? answers.text('fileName') : undefined,
  };
}
