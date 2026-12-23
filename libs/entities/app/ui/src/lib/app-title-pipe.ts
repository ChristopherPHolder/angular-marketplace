import { Pipe, PipeTransform } from '@angular/core';
import { App, appTitle } from '@marketplace/entities/app/model';

/** What it is called: `{{ app | appTitle }}`. Nothing while there is none. */
@Pipe({ name: 'appTitle' })
export class AppTitlePipe implements PipeTransform {
  transform(app: App | null | undefined): string {
    return app ? appTitle(app) : '';
  }
}
