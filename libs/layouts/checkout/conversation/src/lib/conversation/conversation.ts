import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CONVERSATION_OPTIONS } from '../conversation-options';

/**
 * Paying as a chat: the shop says something, you answer. The order is pinned
 * beside it like a note. On a phone it is part of the talk, and the answer waits
 * at the bottom of the screen.
 */
@Component({
  selector: 'layout-checkout-conversation',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './conversation.html',
  styleUrl: './conversation.scss',
  host: { '[class.tilted]': 'options().tilted' },
})
export class Conversation {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(CONVERSATION_OPTIONS.standard, {
    transform: CONVERSATION_OPTIONS.read,
  });
}
