import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readConversationOptions } from '../conversation-options';

/** Paying as a chat: the shop says something, you answer at the bottom of the screen. */
@Component({
  selector: 'layout-checkout-conversation-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './conversation-phone.html',
  styleUrl: './conversation-phone.scss',
})
export class ConversationPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readConversationOptions(this.options()),
  );
}
