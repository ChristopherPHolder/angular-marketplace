import { Pipe, PipeTransform } from '@angular/core';
import { Client, clientTitle } from '@marketplace/entities/client/model';

/** What it is called: `{{ client | clientTitle }}`. Nothing while there is none. */
@Pipe({ name: 'clientTitle' })
export class ClientTitlePipe implements PipeTransform {
  transform(client: Client | null | undefined): string {
    return client ? clientTitle(client) : '';
  }
}
