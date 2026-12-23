import { Component, inject } from '@angular/core';
import { MembersStore } from '@marketplace/community/members/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Image } from '@marketplace/design-system/image';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserTitlePipe } from '@marketplace/entities/user/ui';
import {
  MemberCardOptions,
  readMemberCardOptions,
} from '../member-card-options';

/** One member, with what they say about themselves. */
@Component({
  selector: 'community-member-card-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Image,
    LoadingState,
    MarketLink,
    TextPipe,
    UserTitlePipe,
  ],
  templateUrl: './member-card-widget.html',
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
    .small {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class MemberCardWidget {
  private readonly widget = injectWidget<MemberCardOptions>();
  private readonly store = inject(MembersStore);
  protected readonly options = readMemberCardOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 1,
  }));
}
