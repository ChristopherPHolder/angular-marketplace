import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readConversationOptions } from '../conversation-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-checkout-conversation-settings',
  imports: [TextPipe],
  templateUrl: './conversation-settings.html',
  styleUrl: './conversation-settings.scss',
})
export class ConversationSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readConversationOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
