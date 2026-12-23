import { Pipe, PipeTransform } from '@angular/core';
import {
  Certificate,
  certificateTitle,
} from '@marketplace/entities/certificate/model';

/** What it is called: `{{ certificate | certificateTitle }}`. Nothing while there is none. */
@Pipe({ name: 'certificateTitle' })
export class CertificateTitlePipe implements PipeTransform {
  transform(certificate: Certificate | null | undefined): string {
    return certificate ? certificateTitle(certificate) : '';
  }
}
