import { Pipe, PipeTransform } from '@angular/core';
import { Shift, shiftTitle } from '@marketplace/entities/shift/model';

/** What it is called: `{{ shift | shiftTitle }}`. Nothing while there is none. */
@Pipe({ name: 'shiftTitle' })
export class ShiftTitlePipe implements PipeTransform {
  transform(shift: Shift | null | undefined): string {
    return shift ? shiftTitle(shift) : '';
  }
}
