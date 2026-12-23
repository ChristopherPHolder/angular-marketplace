import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import { ScreenFrame } from '../screen-frame/screen-frame';

const SCREENS = [
  { value: 'phone', label: 'Phone', width: 390, height: 780 },
  { value: 'tablet', label: 'Tablet', width: 820, height: 1080 },
  { value: 'desktop', label: 'Computer', width: 1440, height: 900 },
] as const;

/** The page inside the market, with its header and menus, on every screen people have. */
@Component({
  selector: 'content-page-preview-page',
  imports: [
    Alert,
    Button,
    Icon,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    ScreenFrame,
    SegmentedControl,
    SegmentedOption,
    Skeleton,
    Slot,
    TextPipe,
  ],
  template: `
    <core-page-layout page="content/page-builder/page-preview">
      <ng-template coreSlot="main">
        <core-page-heading heading="Preview">
          <div class="actions">
            <a
              dsButton
              variant="ghost"
              [coreMarketLink]="'content/page-builder/page-builder/' + id()"
            >
              <ds-icon name="arrow-left" /> {{ 'Back to the page' | text }}
            </a>
            @if (page.hasValue() && page.value(); as one) {
              @if (one.status === 'published') {
                <a
                  dsButton
                  variant="secondary"
                  [coreMarketLink]="'content/pages/page/' + one.slug"
                >
                  {{ 'As everybody sees it' | text }}
                </a>
              }
            }
          </div>
        </core-page-heading>
        @if (page.hasValue() && page.value(); as one) {
          <ds-alert tone="info">
            {{
              'With everything you saved, also what isn’t online yet.' | text
            }}
          </ds-alert>
          <ds-segmented-control [label]="'Screen' | text" [(value)]="chosen">
            @for (one of screens; track one.value) {
              <ds-segmented-option [value]="one.value">
                {{ one.label | text }}
              </ds-segmented-option>
            }
          </ds-segmented-control>
          @if (address(); as address) {
            <content-screen-frame
              [address]="address"
              [name]="one.title"
              [width]="screen().width"
              [height]="screen().height"
            />
          }
        } @else if (page.error()) {
          <core-load-failure
            [error]="page.error()"
            message="We couldn’t load the page"
            (retry)="page.reload()"
          />
        } @else {
          <ds-skeleton shape="block" height="480px" />
        }
      </ng-template>
    </core-page-layout>
  `,
  styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }

    ds-segmented-control {
      margin-block: calc(var(--space) * 4);
    }
  `,
})
export class PagePreviewPage {
  protected readonly id = injectRouteId();
  protected readonly page = inject(ArticleStore).article(this.id);
  private readonly market = inject(MarketStore);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly screens = SCREENS;
  protected readonly chosen = signal<string>('phone');
  protected readonly screen = computed(
    () => SCREENS.find(({ value }) => value === this.chosen()) ?? SCREENS[0],
  );
  protected readonly address = computed(() => {
    if (!this.page.hasValue()) return undefined;
    const { id, slug } = this.page.value();
    const { market } = this.market.configuration();
    // Every part is escaped, so this never leaves the market.
    const [where, name, draft] = [market, slug, id].map(encodeURIComponent);
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `/${where}/content/pages/page/${name}?draft=${draft}`,
    );
  });

  constructor() {
    describePage(() => ({
      title: this.page.hasValue() ? this.page.value().title : 'Preview',
      description: 'A page on every screen, before it goes online.',
      isPrivate: true,
    }));
  }
}
