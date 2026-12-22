import { Component, computed, linkedSignal, signal } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Chip } from '@marketplace/design-system/chip';
import { Dialog } from '@marketplace/design-system/dialog';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LeaderPortrait } from '../leader-portrait/leader-portrait';
import {
  Leader,
  LeadershipTeamOptions,
  readLeadershipTeamOptions,
} from '../leadership-team-options';

/**
 * The people who lead the company. Each opens with what they do and what they
 * can be asked about, and from there it goes on to the next one.
 */
@Component({
  selector: 'company-site-leadership-team-widget',
  imports: [
    Button,
    Chip,
    CompanyTextPipe,
    Dialog,
    LeaderPortrait,
    Part,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './leadership-team-widget.html',
  styleUrl: './leadership-team-widget.scss',
})
export class LeadershipTeamWidget {
  private readonly widget = injectWidget<LeadershipTeamOptions>();

  protected readonly options = readLeadershipTeamOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly groups = [
    ...new Set(this.options.leaders.flatMap(({ group }) => group ?? [])),
  ];

  /** Empty for everybody. */
  protected readonly group = signal('');
  protected readonly shown = computed(() =>
    this.options.leaders.filter(
      ({ group }) => !this.group() || group === this.group(),
    ),
  );

  protected readonly isOpen = signal(false);
  /** Whoever was opened last stays, so nothing jumps while the dialog closes. */
  protected readonly opened = linkedSignal<readonly Leader[], number>({
    source: this.shown,
    computation: () => 0,
  });
  protected readonly leader = computed(() => this.shown()[this.opened()]);
  protected readonly next = computed(
    () => this.shown()[(this.opened() + 1) % this.shown().length],
  );

  protected open(index: number): void {
    this.opened.set(index);
    this.isOpen.set(true);
  }

  protected goOn(): void {
    this.opened.update((index) => (index + 1) % this.shown().length);
  }
}
