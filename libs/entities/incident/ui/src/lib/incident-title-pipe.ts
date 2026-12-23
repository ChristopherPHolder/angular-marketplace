import { Pipe, PipeTransform } from '@angular/core';
import { Incident, incidentTitle } from '@marketplace/entities/incident/model';

/** What it is called: `{{ incident | incidentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'incidentTitle' })
export class IncidentTitlePipe implements PipeTransform {
  transform(incident: Incident | null | undefined): string {
    return incident ? incidentTitle(incident) : '';
  }
}
