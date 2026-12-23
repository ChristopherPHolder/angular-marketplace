import { Component, input } from '@angular/core';
import { PageHeading } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';

/**
 * One short question in the middle of the page, what went wrong with the last
 * answer, and other ways below it: `<a slot="others">`.
 */
@Component({
  selector: 'account-access-card',
  imports: [Alert, PageHeading, TextPipe],
  template: `<core-page-heading [heading]="heading()" [intro]="intro()" />
    @if (problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    <ng-content />
    <div class="others"><ng-content select="[slot=others]" /></div>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
      inline-size: min(100%, 26rem);
      margin-inline: auto;
      padding-block: calc(var(--space) * 6);
    }
    .others {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      padding-block-start: calc(var(--space) * 6);
      border-block-start: 1px solid var(--color-border);
    }
    .others:empty {
      display: none;
    }
  `,
})
export class AccessCard {
  readonly heading = input.required<string>();
  readonly intro = input('');
  readonly problem = input<string>();
}
