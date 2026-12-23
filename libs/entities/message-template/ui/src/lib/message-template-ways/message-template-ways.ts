import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

import { MessageTemplateBoard } from '../message-template-board/message-template-board';
import { MessageTemplateMonth } from '../message-template-month/message-template-month';
import { MessageTemplateTimeline } from '../message-template-timeline/message-template-timeline';
import { MessageTemplateComparison } from '../message-template-comparison/message-template-comparison';
import { MessageTemplateBreakdown } from '../message-template-breakdown/message-template-breakdown';
import { MessageTemplateFigures } from '../message-template-figures/message-template-figures';
import { MessageTemplateListSheet } from '../message-template-list-sheet/message-template-list-sheet';
import { MessageTemplateBulk } from '../message-template-bulk/message-template-bulk';

/** The messages of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-message-template-ways',
  imports: [
    MessageTemplateBoard,
    MessageTemplateBreakdown,
    MessageTemplateBulk,
    MessageTemplateComparison,
    MessageTemplateFigures,
    MessageTemplateListSheet,
    MessageTemplateMonth,
    MessageTemplateTimeline,
    TextPipe,
  ],
  templateUrl: './message-template-ways.html',
  styleUrl: './message-template-ways.scss',
})
export class MessageTemplateWays {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MessageTemplate['status'];
  }>();

  protected readonly way = signal('list');
}
