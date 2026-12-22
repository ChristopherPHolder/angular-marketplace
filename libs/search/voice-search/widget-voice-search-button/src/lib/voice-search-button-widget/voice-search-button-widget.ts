import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { VoiceSearchStore } from '@marketplace/search/voice-search/data-access';
import {
  VoiceSearchButtonOptions,
  readVoiceSearchButtonOptions,
} from '../voice-search-button-options';

/**
 * Listens to what somebody is looking for. For full hands and small keyboards.
 */
@Component({
  selector: 'search-voice-search-button-widget',
  imports: [Button, Icon, TextPipe],
  template: `@if (isAvailable()) {
    <div class="view">
      <button
        type="button"
        dsButton
        size="large"
        wide
        [loading]="working.isBusy()"
        (click)="press()"
      >
        <ds-icon name="mic" /> {{ label() | text }}
      </button>
      <p>{{ options.text | text }}</p>
    </div>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: block;
      max-inline-size: 28rem;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class VoiceSearchButtonWidget {
  private readonly widget = injectWidget<VoiceSearchButtonOptions>();
  private readonly store = inject(VoiceSearchStore);
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  protected readonly options = readVoiceSearchButtonOptions(
    this.widget.options,
  );
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'Here is what we found' : this.options.title,
  );
  protected readonly isAvailable = computed(() => this.store.isSupported());

  protected async press(): Promise<void> {
    const isDone = await this.working.run(async () => {
      const words = await this.store.listen();
      const { market } = this.market.configuration();
      await this.router.navigate(
        [marketUrl(market, 'search/results/results')],
        { queryParams: { q: words } },
      );
    });
    this.isDone.set(isDone);
  }
}
