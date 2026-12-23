import { Pipe, PipeTransform } from '@angular/core';
import { Repair, repairTitle } from '@marketplace/entities/repair/model';

/** What it is called: `{{ repair | repairTitle }}`. Nothing while there is none. */
@Pipe({ name: 'repairTitle' })
export class RepairTitlePipe implements PipeTransform {
  transform(repair: Repair | null | undefined): string {
    return repair ? repairTitle(repair) : '';
  }
}
