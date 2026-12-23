import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import { TryItOnOptions, readTryItOnOptions } from '../try-it-on-options';
import { TRY_IT_ON_QUESTIONS } from '../try-it-on-questions';

/** Asks to try it before buying. */
@Component({
  selector: 'product-try-it-on-widget',
  imports: [Alert, EmptyState, FormSuccess, SchemaForm, TextPipe],
  templateUrl: './try-it-on-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .view {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      .view {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class TryItOnWidget {
  private readonly widget = injectWidget<TryItOnOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreviewsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readTryItOnOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() =>
        this.store.send('try-it-on', answers, this.listingId),
      ),
    );
  }
  protected readonly questions = TRY_IT_ON_QUESTIONS;
}
