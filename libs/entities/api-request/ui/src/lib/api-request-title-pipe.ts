import { Pipe, PipeTransform } from '@angular/core';
import {
  ApiRequest,
  apiRequestTitle,
} from '@marketplace/entities/api-request/model';

/** What it is called: `{{ apiRequest | apiRequestTitle }}`. Nothing while there is none. */
@Pipe({ name: 'apiRequestTitle' })
export class ApiRequestTitlePipe implements PipeTransform {
  transform(apiRequest: ApiRequest | null | undefined): string {
    return apiRequest ? apiRequestTitle(apiRequest) : '';
  }
}
