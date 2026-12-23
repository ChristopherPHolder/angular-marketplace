import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  RENTAL_STATUSES,
  Rental,
  rentalOption,
} from '@marketplace/entities/rental/model';

/** Where it stands, in a word and a color: reserved, picked up, late, returned, cancelled. */
@Component({
  selector: 'entity-rental-label',
  imports: [Badge, TextPipe],
  templateUrl: './rental-label.html',
  styleUrl: './rental-label.scss',
})
export class RentalLabel {
  readonly rental = input.required<Rental>();

  protected readonly status = computed(() =>
    rentalOption(RENTAL_STATUSES, this.rental().status),
  );
}
