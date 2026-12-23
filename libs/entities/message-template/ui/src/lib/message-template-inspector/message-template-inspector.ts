import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

import { MessageTemplateDetailPanel } from '../message-template-detail-panel/message-template-detail-panel';
import { MessageTemplatePrintSheet } from '../message-template-print-sheet/message-template-print-sheet';
import { MessageTemplateQuickEdit } from '../message-template-quick-edit/message-template-quick-edit';
import { MessageTemplateActivity } from '../message-template-activity/message-template-activity';
import { MessageTemplateFlow } from '../message-template-flow/message-template-flow';

/** More ways to look at one message. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-message-template-inspector',
  imports: [
    MessageTemplateActivity,
    MessageTemplateDetailPanel,
    MessageTemplateFlow,
    MessageTemplatePrintSheet,
    MessageTemplateQuickEdit,
    TextPipe,
  ],
  templateUrl: './message-template-inspector.html',
  styleUrl: './message-template-inspector.scss',
})
export class MessageTemplateInspector {
  readonly messageTemplate = input.required<MessageTemplate>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<MessageTemplate>>();

  protected readonly way = signal('');
}
