import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Incident } from '@marketplace/entities/incident/model';

/** What people look for in an incident. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-incident-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './incident-highlight.html',
})
export class IncidentHighlight {
  readonly incident = input.required<Incident>();
}
