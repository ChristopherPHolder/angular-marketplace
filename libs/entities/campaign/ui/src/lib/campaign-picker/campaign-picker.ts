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
import { Campaign, campaignTitle } from '@marketplace/entities/campaign/model';

import type { FormValueControl } from '@angular/forms/signals';
import { CampaignLabel } from '../campaign-label/campaign-label';

/** Chooses one of several campaigns by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-campaign-picker',
  imports: [CampaignLabel, Combobox, TextPipe],
  templateUrl: './campaign-picker.html',
  styleUrl: './campaign-picker.scss',
})
export class CampaignPicker implements FormValueControl<string> {
  readonly campaigns = input.required<readonly Campaign[]>();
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
    this.campaigns().map((campaign) => ({
      value: campaign.id,
      label: campaignTitle(campaign),
      hint: campaign.advertiserName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.campaigns().find(({ id }) => id === this.value()),
  );
}
