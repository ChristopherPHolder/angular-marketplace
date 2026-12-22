import { Pipe, PipeTransform } from '@angular/core';
import {
  Notification,
  notificationTitle,
} from '@marketplace/entities/notification/model';

/** What it is called: `{{ notification | notificationTitle }}`. Nothing while there is none. */
@Pipe({ name: 'notificationTitle' })
export class NotificationTitlePipe implements PipeTransform {
  transform(notification: Notification | null | undefined): string {
    return notification ? notificationTitle(notification) : '';
  }
}
