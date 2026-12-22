import { Pipe, PipeTransform } from '@angular/core';
import { User, userTitle } from '@marketplace/entities/user/model';

/** What it is called: `{{ user | userTitle }}`. Nothing while there is none. */
@Pipe({ name: 'userTitle' })
export class UserTitlePipe implements PipeTransform {
  transform(user: User | null | undefined): string {
    return user ? userTitle(user) : '';
  }
}
