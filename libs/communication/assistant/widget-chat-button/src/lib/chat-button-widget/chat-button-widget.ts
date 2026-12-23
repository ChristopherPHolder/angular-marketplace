import { Component, signal } from '@angular/core';
import { Params } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  ChatButtonOptions,
  readChatButtonOptions,
} from '../chat-button-options';

/** A way to the assistant from wherever somebody is. */
@Component({
  selector: 'communication-chat-button-widget',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<div class="view">
    <a
      dsButton
      variant="secondary"
      size="small"
      coreMarketLink="communication/assistant"
      [marketLinkParams]="params"
      ><ds-icon name="sparkles" /> {{ label() | text }}</a
    >
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: inline-block;
    }
  `,
})
export class ChatButtonWidget {
  private readonly widget = injectWidget<ChatButtonOptions>();
  protected readonly options = readChatButtonOptions(this.widget.options);
  protected readonly params: Params = {};
  protected readonly label = signal(this.options.title);
}
