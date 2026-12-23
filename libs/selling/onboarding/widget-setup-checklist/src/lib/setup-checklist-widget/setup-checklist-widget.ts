import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Checklist, ChecklistItem } from '@marketplace/design-system/checklist';
import { OnboardingStore } from '@marketplace/selling/onboarding/data-access';
import { setupSteps } from '@marketplace/selling/onboarding/util';
import {
  SetupChecklistOptions,
  readSetupChecklistOptions,
} from '../setup-checklist-options';

/**
 * What is left to do before a shop is ready. It takes no room for those who are
 * done, or don't sell.
 */
@Component({
  selector: 'selling-setup-checklist-widget',
  imports: [Button, Checklist, ChecklistItem, MarketLink, TextPipe],
  templateUrl: './setup-checklist-widget.html',
  styleUrl: './setup-checklist-widget.scss',
  host: { '[hidden]': 'view() === "nothing"' },
})
export class SetupChecklistWidget {
  private readonly widget = injectWidget<SetupChecklistOptions>();
  private readonly store = inject(OnboardingStore);

  protected readonly label = this.widget.label;
  protected readonly options = readSetupChecklistOptions(this.widget.options);
  private readonly own = this.store.own();
  protected readonly shop = computed(() =>
    this.own.hasValue() ? this.own.value().items.at(0) : undefined,
  );
  private readonly listings = this.store.listingCount(this.shop);
  protected readonly steps = computed(() => {
    const [shop, listings] = [this.shop(), this.listings()];
    // Not before it is known, or a finished list flashes by.
    return shop && listings !== undefined ? setupSteps(shop, listings) : [];
  });
  protected readonly done = computed(
    () => this.steps().filter(({ isDone }) => isDone).length,
  );
  protected readonly view = computed(() => {
    const steps = this.steps();
    if (steps.length) {
      const isDone = this.done() === steps.length;
      if (!isDone) return 'steps';
      return this.options.whenComplete === 'say' ? 'done' : 'nothing';
    }
    const isStranger = this.own.hasValue() && !this.shop();
    return isStranger && this.options.invitesOthers ? 'invitation' : 'nothing';
  });
}
