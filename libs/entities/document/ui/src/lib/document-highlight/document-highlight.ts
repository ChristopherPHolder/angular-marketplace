import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Document } from '@marketplace/entities/document/model';

/** What people look for in a document. Every larger view has it in it. */
@Component({
  selector: 'entity-document-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './document-highlight.html',
  styleUrl: './document-highlight.scss',
})
export class DocumentHighlight {
  readonly document = input.required<Document>();
}
