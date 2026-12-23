import { Pipe, PipeTransform } from '@angular/core';
import { Role, roleTitle } from '@marketplace/entities/role/model';

/** What it is called: `{{ role | roleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'roleTitle' })
export class RoleTitlePipe implements PipeTransform {
  transform(role: Role | null | undefined): string {
    return role ? roleTitle(role) : '';
  }
}
