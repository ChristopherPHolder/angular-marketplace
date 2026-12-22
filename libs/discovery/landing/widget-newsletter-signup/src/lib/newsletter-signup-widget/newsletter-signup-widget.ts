import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { NewsletterSignupCompact } from '../newsletter-signup-compact/newsletter-signup-compact';
import { NewsletterSignupFull } from '../newsletter-signup-full/newsletter-signup-full';
import { NewsletterSignupOneLine } from '../newsletter-signup-one-line/newsletter-signup-one-line';
import {
  NewsletterSignupOptions,
  readNewsletterSignupOptions,
} from '../newsletter-signup-options';
import { NewsletterSignupPanel } from '../newsletter-signup-panel/newsletter-signup-panel';
import { NewsletterSignupSkeleton } from '../newsletter-signup-skeleton/newsletter-signup-skeleton';
import { NewsletterSignupSteps } from '../newsletter-signup-steps/newsletter-signup-steps';

/** New things by e-mail, for people who want them. */
@Component({
  selector: 'discovery-newsletter-signup-widget',
  imports: [
    Alert,
    FormSuccess,
    NewsletterSignupCompact,
    NewsletterSignupFull,
    NewsletterSignupOneLine,
    NewsletterSignupPanel,
    NewsletterSignupSkeleton,
    NewsletterSignupSteps,
    TextPipe,
  ],
  templateUrl: './newsletter-signup-widget.html',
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
  `,
})
export class NewsletterSignupWidget {
  private readonly widget = injectWidget<NewsletterSignupOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LandingStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readNewsletterSignupOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() =>
        this.store.send('newsletter-signup', answers),
      ),
    );
  }
}
