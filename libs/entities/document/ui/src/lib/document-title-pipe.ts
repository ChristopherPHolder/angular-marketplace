import { Pipe, PipeTransform } from '@angular/core';
import { Document, documentTitle } from '@marketplace/entities/document/model';

/** What it is called: `{{ document | documentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'documentTitle' })
export class DocumentTitlePipe implements PipeTransform {
  transform(document: Document | null | undefined): string {
    return document ? documentTitle(document) : '';
  }
}
