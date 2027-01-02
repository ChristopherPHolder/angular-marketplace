import { Component, computed } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectAnswerCounts } from '@marketplace/core/search/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { buildQuery } from '@marketplace/toolkit/urls';
import {
  AnswerLinksOptions,
  DrawnAnswer,
  readAnswerLinksOptions,
} from '../answer-links-options';

/**
 * The answers to one question in large words, each with how many there are and
 * a way to them: the kinds of boat there are, or the places to find one.
 */
@Component({
  selector: 'search-answer-links-widget',
  imports: [MarketLink, NumberPipe, TextPipe, WidgetFrame],
  templateUrl: './answer-links-widget.html',
  styleUrl: './answer-links-widget.scss',
})
export class AnswerLinksWidget {
  private readonly widget = injectWidget<AnswerLinksOptions>();
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readAnswerLinksOptions(this.widget.options);
  private readonly always: Readonly<Record<string, readonly string[]>> = this
    .options.type
    ? { type: [this.options.type] }
    : {};
  protected readonly counts = injectAnswerCounts(this.always);
  protected readonly links = computed(() => {
    const { answers, attribute, count, without } = this.options;
    const found =
      (this.counts.hasValue() ? this.counts.value() : undefined)?.find(
        ({ name }) => name === attribute,
      )?.options ?? [];
    const wanted: readonly DrawnAnswer[] = answers.length
      ? answers
      : found
          .filter(({ value }) => !without.includes(value))
          .map(({ value }) => ({ answer: value }));
    return wanted
      .map((one) => ({
        ...one,
        count: found.find(({ value }) => value === one.answer)?.count ?? 0,
        link: `search/results?${buildQuery({
          ...(this.options.type && { 'f.type': this.options.type }),
          [`f.${attribute}`]: one.answer,
        })}`,
      }))
      .filter((one) => one.count > 0)
      .slice(0, count);
  });
}
