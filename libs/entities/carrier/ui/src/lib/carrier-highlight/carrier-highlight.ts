import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Carrier } from '@marketplace/entities/carrier/model';

/** What people look for in a carrier. Every larger view has it in it. */
@Component({
  selector: 'entity-carrier-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './carrier-highlight.html',
  styleUrl: './carrier-highlight.scss',
})
export class CarrierHighlight {
  readonly carrier = input.required<Carrier>();
}
