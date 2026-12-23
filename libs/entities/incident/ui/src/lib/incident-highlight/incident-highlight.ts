import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Incident } from '@marketplace/entities/incident/model';

/** What people look for in an incident. Every larger view has it in it. */
@Component({
  selector: 'entity-incident-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './incident-highlight.html',
  styleUrl: './incident-highlight.scss',
})
export class IncidentHighlight {
  readonly incident = input.required<Incident>();
}
