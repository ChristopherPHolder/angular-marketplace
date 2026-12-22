import { Component, computed, inject } from '@angular/core';
import { Safety, SafetyTopic } from '@marketplace/account/security/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checklist, ChecklistItem } from '@marketplace/design-system/checklist';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SecurityCheckOptions,
  readSecurityCheckOptions,
} from '../security-check-options';

interface Advice {
  readonly fine: { readonly label: string };
  readonly open: { readonly label: string };
  readonly link: string;
  readonly text: string;
}

const ADVICE: Readonly<Record<SafetyTopic, Advice>> = {
  'second-step': {
    fine: { label: 'Signing in takes your phone as well' },
    open: { label: 'Your password alone is enough to get in' },
    link: 'account/security/two-step-sign-in',
    text: 'Turn on two-step sign-in',
  },
  'recovery-codes': {
    fine: { label: 'You can get in without your phone' },
    open: { label: 'Recovery codes left: {count}' },
    link: 'account/security/two-step-sign-in',
    text: 'Get new recovery codes',
  },
  devices: {
    fine: { label: 'No forgotten devices' },
    open: { label: 'Devices nobody used for a month: {count}' },
    link: 'account/security/sessions',
    text: 'See your devices',
  },
};

/** What somebody did to keep others out of their account, and the next step. */
@Component({
  selector: 'account-security-check-widget',
  imports: [
    Checklist,
    ChecklistItem,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './security-check-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SecurityCheckWidget {
  protected readonly options = readSecurityCheckOptions(
    injectWidget<SecurityCheckOptions>().options,
  );
  protected readonly advice = ADVICE;
  protected readonly points = inject(Safety).points();
  protected readonly done = computed(() =>
    this.points.hasValue()
      ? this.points.value().filter(({ isFine }) => isFine).length
      : 0,
  );
  protected readonly isHidden = computed(
    () =>
      this.options.whenDone === 'hide' &&
      this.points.hasValue() &&
      this.done() === this.points.value().length,
  );
}
