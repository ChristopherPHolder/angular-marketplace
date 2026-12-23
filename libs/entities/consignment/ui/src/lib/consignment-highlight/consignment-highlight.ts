import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

/** What people look for in a consignment. Every larger view has it in it. */
@Component({
  selector: 'entity-consignment-highlight',
  imports: [TextPipe],
  templateUrl: './consignment-highlight.html',
  styleUrl: './consignment-highlight.scss',
})
export class ConsignmentHighlight {
  readonly consignment = input.required<Consignment>();
}
