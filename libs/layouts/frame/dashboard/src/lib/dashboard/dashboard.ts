import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SkipLink } from '@marketplace/design-system/link';
import { DASHBOARD_OPTIONS } from '../dashboard-options';

/**
 * Separate panes that fill the window, and only the page scrolls. On a phone the
 * menu is a strip to swipe through. The panel folds on both.
 */
@Component({
  selector: 'layout-frame-dashboard',
  imports: [NgTemplateOutlet, SkipLink, TextPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  host: { '[attr.data-density]': 'options().density' },
})
export class Dashboard {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DASHBOARD_OPTIONS.standard, {
    transform: DASHBOARD_OPTIONS.read,
  });
}
