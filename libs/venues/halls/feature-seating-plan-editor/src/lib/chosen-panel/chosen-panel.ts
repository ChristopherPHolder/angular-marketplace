import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { isPart, thingsOf } from '@marketplace/venues/halls/util';
import { LandmarkSettings } from '../landmark-settings/landmark-settings';
import { RowsSettings } from '../rows-settings/rows-settings';
import { SeveralSettings } from '../several-settings/several-settings';
import { StandingSettings } from '../standing-settings/standing-settings';
import { TableSettings } from '../table-settings/table-settings';
import { ThingPlace } from '../thing-place/thing-place';

/** Everything about what is chosen on the plan. */
@Component({
  selector: 'venues-chosen-panel',
  imports: [
    Button,
    FormField,
    Icon,
    Input,
    LandmarkSettings,
    RowsSettings,
    SeveralSettings,
    StandingSettings,
    TableSettings,
    TextPipe,
    ThingPlace,
  ],
  templateUrl: './chosen-panel.html',
  styleUrl: './chosen-panel.scss',
})
export class ChosenPanel {
  protected readonly draft = inject(PlanDraft);
  protected readonly thing = this.draft.only;
  protected readonly part = computed(() => {
    const thing = this.thing();
    return thing && isPart(thing) ? thing : undefined;
  });
  protected readonly landmark = computed(() => {
    const thing = this.thing();
    return thing && !isPart(thing) ? thing : undefined;
  });

  protected rename(name: string): void {
    const thing = this.thing();
    if (thing) {
      this.draft.change(thing.id, { name: name || undefined }, Date.now());
    }
  }

  /** The short name is on every ticket, so two parts can't share one. */
  protected shorten(typed: string): void {
    const thing = this.thing();
    const id = typed.trim();
    const isTaken = thingsOf(this.draft.plan()).some((one) => one.id === id);
    if (thing && id && !id.includes('/') && !isTaken) {
      this.draft.change(thing.id, { id });
    }
  }
}
