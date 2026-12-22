import { Pipe, PipeTransform } from '@angular/core';
import { Quote, quoteTitle } from '@marketplace/entities/quote/model';

/** What it is called: `{{ quote | quoteTitle }}`. Nothing while there is none. */
@Pipe({ name: 'quoteTitle' })
export class QuoteTitlePipe implements PipeTransform {
  transform(quote: Quote | null | undefined): string {
    return quote ? quoteTitle(quote) : '';
  }
}
