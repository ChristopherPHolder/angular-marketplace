import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ChatSearchStore } from '@marketplace/search/chat-search/data-access';
import {
  SearchChatOptions,
  readSearchChatOptions,
} from '../search-chat-options';
import { SEARCH_CHAT_QUESTIONS } from '../search-chat-questions';

/** People describe what they need in their own words, and get an answer. */
@Component({
  selector: 'search-search-chat-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class SearchChatWidget {
  private readonly widget = injectWidget<SearchChatOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ChatSearchStore);
  protected readonly options = readSearchChatOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('search-chat', answers);
  protected readonly questions = SEARCH_CHAT_QUESTIONS;
}
