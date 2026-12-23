import { Component, computed, signal } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import {
  AWeekHereOptions,
  MOMENT_KINDS,
  readAWeekHereOptions,
} from '../a-week-here-options';
import { weeksOf } from '../week-of';

/**
 * The week of somebody who works here. Side by side on the clock where there is
 * room for it, one day after the other where there isn't.
 */
@Component({
  selector: 'company-site-a-week-here-widget',
  imports: [
    CompanyTextPipe,
    NumberPipe,
    Part,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './a-week-here-widget.html',
  styleUrl: './a-week-here-widget.scss',
})
export class AWeekHereWidget {
  private readonly widget = injectWidget<AWeekHereOptions>();

  protected readonly options = readAWeekHereOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly kinds = MOMENT_KINDS;
  protected readonly weeks = weeksOf(this.options.moments);
  protected readonly person = signal(this.weeks.at(0)?.person ?? '');
  protected readonly week = computed(() =>
    this.weeks.find(({ person }) => person === this.person()),
  );
}
