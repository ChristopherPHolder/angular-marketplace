import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Menu, MenuItem } from '@marketplace/design-system/menu';
import { Listing } from '@marketplace/entities/listing/model';
import { OpeningMenu } from '@marketplace/interactions/opening-menus';

/**
 * What can be done with it, the most useful first. Actions this market doesn’t
 * have are left out.
 */
@Component({
  selector: 'listing-condition-report-page-actions-menu',
  imports: [Button, Icon, Menu, MenuItem, OpeningMenu, TextPipe],
  template: `<button
      type="button"
      dsButton
      variant="ghost"
      iconOnly
      interactionOpeningMenu
      [menu]="menu"
      [(open)]="isOpen"
      [attr.aria-label]="'More' | text"
    >
      <ds-icon name="more" />
    </button>
    <div #menu class="menu" [hidden]="!isOpen()">
      <ds-menu
        [label]="'More' | text"
        (chosen)="isOpen.set(false)"
        (dismissed)="isOpen.set(false)"
      >
        <button type="button" dsMenuItem icon="link" (click)="copyLink()">
          {{ 'Copy the link' | text }}
        </button>
        <button type="button" dsMenuItem icon="download" (click)="print()">
          {{ 'Print it' | text }}
        </button>
      </ds-menu>
    </div>
    <span class="said" role="status">{{ said() | text }}</span>`,
  styles: `
    :host {
      position: relative;
      display: flex;
      gap: calc(var(--space) * 2);
    }
    .menu {
      position: absolute;
      inset-block-start: 100%;
      inset-inline-end: 0;
      z-index: 2;
      min-inline-size: 14rem;
    }
    .said {
      position: absolute;
      inset-block-start: 100%;
      inset-inline-end: 0;
      font-size: 0.75rem;
      white-space: nowrap;
    }
  `,
})
export class ConditionReportPageActionsMenu {
  private readonly window = inject(DOCUMENT).defaultView;

  readonly listing = input.required<Listing>();

  protected readonly isOpen = signal(false);
  protected readonly said = signal('');

  protected async copyLink(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(
        this.window.location.href,
      );
      this.said.set('Copied');
    } catch {
      this.said.set('This browser won’t let us copy it');
    }
  }

  protected print(): void {
    this.window?.print();
  }
}
