import { Pipe, PipeTransform } from '@angular/core';
import { Partner, partnerTitle } from '@marketplace/entities/partner/model';

/** What it is called: `{{ partner | partnerTitle }}`. Nothing while there is none. */
@Pipe({ name: 'partnerTitle' })
export class PartnerTitlePipe implements PipeTransform {
  transform(partner: Partner | null | undefined): string {
    return partner ? partnerTitle(partner) : '';
  }
}
