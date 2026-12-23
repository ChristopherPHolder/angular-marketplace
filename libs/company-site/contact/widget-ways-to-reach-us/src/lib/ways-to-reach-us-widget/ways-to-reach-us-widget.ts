import {
  Component,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { isOpenAt, nextOpening } from '@marketplace/toolkit/dates';
import { UniqueIds } from '@marketplace/toolkit/ids';
import {
  ContactTopic,
  WaysToReachUsOptions,
  readWaysToReachUsOptions,
} from '../ways-to-reach-us-options';

const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

/**
 * Somebody says what it is about and sees the quickest way: often a page that
 * knows the answer, and whether anybody picks up the phone right now.
 */
@Component({
  selector: 'company-site-ways-to-reach-us-widget',
  imports: [Button, CompanyTextPipe, Icon, Link, MarketLink, Part, TextPipe],
  templateUrl: './ways-to-reach-us-widget.html',
  styleUrl: './ways-to-reach-us-widget.scss',
})
export class WaysToReachUsWidget {
  private readonly widget = injectWidget<WaysToReachUsOptions>();

  protected readonly options = readWaysToReachUsOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly id = inject(UniqueIds).next('ways-to-reach-us');
  protected readonly topic = signal<ContactTopic | undefined>(
    this.options.topics.at(0),
  );
  /** Only the browser knows what time it is when somebody reads this. */
  private readonly now = signal<Date | undefined>(undefined);
  protected readonly phone = computed(() => {
    const now = this.now();
    const { hours } = this.options;
    if (!now || !hours.length) return undefined;
    const next = nextOpening(hours, now, 'UTC');
    return {
      isOpen: isOpenAt(hours, now, 'UTC'),
      day: WEEKDAYS[(next?.weekday ?? 1) - 1],
      time: next?.opens ?? '',
    };
  });

  constructor() {
    afterNextRender(() => this.now.set(new Date()));
  }

  protected toLink(phone: string): string {
    return `tel:${phone.replaceAll(' ', '')}`;
  }
}
