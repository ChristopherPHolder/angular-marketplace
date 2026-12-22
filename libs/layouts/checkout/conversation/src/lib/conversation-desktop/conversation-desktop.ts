import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readConversationOptions } from '../conversation-options';

/** The conversation runs down the middle, your answers on the right. The order is pinned beside it like a note. */
@Component({
  selector: 'layout-checkout-conversation-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './conversation-desktop.html',
  styleUrl: './conversation-desktop.scss',
})
export class ConversationDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readConversationOptions(this.options()),
  );
}
