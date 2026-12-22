import { Pipe, PipeTransform } from '@angular/core';
import { ApiKey, apiKeyTitle } from '@marketplace/entities/api-key/model';

/** What it is called: `{{ apiKey | apiKeyTitle }}`. Nothing while there is none. */
@Pipe({ name: 'apiKeyTitle' })
export class ApiKeyTitlePipe implements PipeTransform {
  transform(apiKey: ApiKey | null | undefined): string {
    return apiKey ? apiKeyTitle(apiKey) : '';
  }
}
