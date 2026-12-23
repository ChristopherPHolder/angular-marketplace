import { Pipe, PipeTransform } from '@angular/core';
import {
  Consignment,
  consignmentTitle,
} from '@marketplace/entities/consignment/model';

/** What it is called: `{{ consignment | consignmentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'consignmentTitle' })
export class ConsignmentTitlePipe implements PipeTransform {
  transform(consignment: Consignment | null | undefined): string {
    return consignment ? consignmentTitle(consignment) : '';
  }
}
