import { Pipe, PipeTransform } from '@angular/core';
import { Supplier, supplierTitle } from '@marketplace/entities/supplier/model';

/** What it is called: `{{ supplier | supplierTitle }}`. Nothing while there is none. */
@Pipe({ name: 'supplierTitle' })
export class SupplierTitlePipe implements PipeTransform {
  transform(supplier: Supplier | null | undefined): string {
    return supplier ? supplierTitle(supplier) : '';
  }
}
