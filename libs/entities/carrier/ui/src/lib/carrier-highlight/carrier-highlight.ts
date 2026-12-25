import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Carrier } from '@marketplace/entities/carrier/model';

/** What people look for in a carrier. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-carrier-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './carrier-highlight.html',
})
export class CarrierHighlight {
  readonly carrier = input.required<Carrier>();
}
