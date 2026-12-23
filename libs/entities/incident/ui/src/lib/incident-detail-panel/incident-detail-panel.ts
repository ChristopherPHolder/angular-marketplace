import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** Everything about one incident beside a list, in groups that fold. */
@Component({
  selector: 'entity-incident-detail-panel',
  imports: [DatePipe, IncidentTitlePipe, TextPipe],
  templateUrl: './incident-detail-panel.html',
  styleUrl: './incident-detail-panel.scss',
})
export class IncidentDetailPanel {
  readonly incident = input.required<Incident>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INCIDENT_SEVERITY_OPTIONS = INCIDENT_SEVERITY_OPTIONS;
  protected readonly INCIDENT_AREA_OPTIONS = INCIDENT_AREA_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.incident().id);
    this.copied.set(true);
  }
}
