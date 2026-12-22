import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import {
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ConversationLabel } from '../conversation-label/conversation-label';

/** Chooses one of several conversations by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-conversation-picker',
  imports: [Combobox, ConversationLabel, TextPipe],
  templateUrl: './conversation-picker.html',
  styleUrl: './conversation-picker.scss',
})
export class ConversationPicker implements FormValueControl<string> {
  readonly conversations = input.required<readonly Conversation[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.conversations().map((conversation) => ({
      value: conversation.id,
      label: conversationTitle(conversation),
      hint: conversation.withName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.conversations().find(({ id }) => id === this.value()),
  );
}
