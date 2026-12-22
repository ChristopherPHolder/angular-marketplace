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
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

import type { FormValueControl } from '@angular/forms/signals';
import { MediaAssetLabel } from '../media-asset-label/media-asset-label';

/** Chooses one of several files by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-media-asset-picker',
  imports: [Combobox, MediaAssetLabel, TextPipe],
  templateUrl: './media-asset-picker.html',
  styleUrl: './media-asset-picker.scss',
})
export class MediaAssetPicker implements FormValueControl<string> {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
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
    this.mediaAssets().map((mediaAsset) => ({
      value: mediaAsset.id,
      label: mediaAssetTitle(mediaAsset),
      hint: mediaAsset.folder,
    })),
  );
  protected readonly chosen = computed(() =>
    this.mediaAssets().find(({ id }) => id === this.value()),
  );
}
