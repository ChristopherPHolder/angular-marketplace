import { Answers, FormValues } from '@marketplace/core/forms/util';
import { CertificateDraft } from '@marketplace/entities/certificate/model';

/** What the page knows without asking. */
export interface CertificateStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function certificateDraftFrom(
  values: FormValues,
  from: CertificateStart,
): CertificateDraft {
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
