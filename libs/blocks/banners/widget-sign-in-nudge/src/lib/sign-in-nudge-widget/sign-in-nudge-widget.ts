import { Component, inject } from '@angular/core';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SignInNudgeBar } from '../sign-in-nudge-bar/sign-in-nudge-bar';
import { SignInNudgeCard } from '../sign-in-nudge-card/sign-in-nudge-card';
import { SignInNudgeInline } from '../sign-in-nudge-inline/sign-in-nudge-inline';
import {
  SignInNudgeOptions,
  readSignInNudgeOptions,
} from '../sign-in-nudge-options';

/**
 * Why it is worth having an account. People who are signed in don’t see it.
 */
@Component({
  selector: 'blocks-sign-in-nudge-widget',
  imports: [SignInNudgeBar, SignInNudgeCard, SignInNudgeInline],
  template: `@if (!session.isSignedIn()) {
    @switch (design) {
      @case ('card') {
        <blocks-sign-in-nudge-card [options]="options" />
      }
      @case ('bar') {
        <blocks-sign-in-nudge-bar [options]="options" />
      }
      @default {
        <blocks-sign-in-nudge-inline [options]="options" />
      }
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: { '[hidden]': 'session.isSignedIn()' },
})
export class SignInNudgeWidget {
  private readonly widget = injectWidget<SignInNudgeOptions>();
  protected readonly session = inject(Session);
  protected readonly design = this.widget.design ?? 'inline';
  protected readonly options = readSignInNudgeOptions(this.widget.options);
}
