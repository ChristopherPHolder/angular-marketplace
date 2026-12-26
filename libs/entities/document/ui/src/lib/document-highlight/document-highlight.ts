import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Document } from '@marketplace/entities/document/model';

/** What people look for in a document. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-document-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './document-highlight.html',
})
export class DocumentHighlight {
  readonly document = input.required<Document>();
}
