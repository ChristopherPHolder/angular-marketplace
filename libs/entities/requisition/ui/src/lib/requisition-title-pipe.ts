import { Pipe, PipeTransform } from '@angular/core';
import {
  Requisition,
  requisitionTitle,
} from '@marketplace/entities/requisition/model';

/** What it is called: `{{ requisition | requisitionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'requisitionTitle' })
export class RequisitionTitlePipe implements PipeTransform {
  transform(requisition: Requisition | null | undefined): string {
    return requisition ? requisitionTitle(requisition) : '';
  }
}
