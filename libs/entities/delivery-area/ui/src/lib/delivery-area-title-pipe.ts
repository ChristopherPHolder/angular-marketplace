import { Pipe, PipeTransform } from '@angular/core';
import {
  DeliveryArea,
  deliveryAreaTitle,
} from '@marketplace/entities/delivery-area/model';

/** What it is called: `{{ deliveryArea | deliveryAreaTitle }}`. Nothing while there is none. */
@Pipe({ name: 'deliveryAreaTitle' })
export class DeliveryAreaTitlePipe implements PipeTransform {
  transform(deliveryArea: DeliveryArea | null | undefined): string {
    return deliveryArea ? deliveryAreaTitle(deliveryArea) : '';
  }
}
