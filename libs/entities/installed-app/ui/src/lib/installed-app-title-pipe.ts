import { Pipe, PipeTransform } from '@angular/core';
import {
  InstalledApp,
  installedAppTitle,
} from '@marketplace/entities/installed-app/model';

/** What it is called: `{{ installedApp | installedAppTitle }}`. Nothing while there is none. */
@Pipe({ name: 'installedAppTitle' })
export class InstalledAppTitlePipe implements PipeTransform {
  transform(installedApp: InstalledApp | null | undefined): string {
    return installedApp ? installedAppTitle(installedApp) : '';
  }
}
