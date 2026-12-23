import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';

import { MessageTemplateLabel } from '../message-template-label/message-template-label';
import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** One message on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-message-template-print-sheet',
  imports: [
    DatePipe,
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-print-sheet.html',
  styleUrl: './message-template-print-sheet.scss',
})
export class MessageTemplatePrintSheet {
  readonly messageTemplate = input.required<MessageTemplate>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MESSAGE_TEMPLATE_PURPOSE_OPTIONS =
    MESSAGE_TEMPLATE_PURPOSE_OPTIONS;
  protected readonly MESSAGE_TEMPLATE_CHANNEL_OPTIONS =
    MESSAGE_TEMPLATE_CHANNEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
