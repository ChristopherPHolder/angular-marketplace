import { NgTemplateOutlet } from '@angular/common';
import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Avatar } from '@marketplace/design-system/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  GuidesStore,
  guideTopics,
} from '@marketplace/discovery/guides/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideLabel,
  GuideStory,
  GuideTitlePipe,
} from '@marketplace/entities/guide/ui';
import { shareTargets } from '@marketplace/interactions/sharing';
import {
  GuideArticleOptions,
  readGuideArticleOptions,
} from '../guide-article-options';

const NAMES = { facebook: 'Facebook', x: 'X', whatsapp: 'WhatsApp' } as const;

/** A guide like an article of a magazine: the way back, the picture, all of the text and who wrote it. */
@Component({
  selector: 'discovery-guide-article-widget',
  imports: [
    Avatar,
    Breadcrumb,
    Button,
    DatePipe,
    EmptyState,
    ErrorMessage,
    GuideLabel,
    GuideStory,
    GuideTitlePipe,
    Icon,
    Image,
    LoadingState,
    MarketLink,
    NgTemplateOutlet,
    TextPipe,
  ],
  templateUrl: './guide-article-widget.html',
  styleUrl: './guide-article-widget.scss',
})
export class GuideArticleWidget {
  private readonly widget = injectWidget<GuideArticleOptions>();
  private readonly market = inject(MarketStore).configuration;
  private readonly texts = inject(Texts);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  protected readonly guideId = this.widget.context['guideId'];
  protected readonly options = readGuideArticleOptions(this.widget.options);
  protected readonly guide = inject(GuidesStore).one(() => this.guideId);
  private readonly shown = computed(() =>
    this.guide.hasValue() ? this.guide.value() : undefined,
  );
  protected readonly topics = computed(() => {
    const guide = this.shown();
    return guide ? guideTopics(guide) : [];
  });
  protected readonly steps = computed((): readonly BreadcrumbItem[] => {
    const guide = this.shown();
    const topic = guide?.topic;
    return [
      { label: this.texts.text('Home'), link: this.to('') },
      {
        label: this.texts.text('Guides and advice'),
        link: this.to('discovery/guides'),
      },
      ...(topic
        ? [{ label: topic, link: this.to('discovery/guides', { topic }) }]
        : []),
      ...(guide ? [{ label: guideTitle(guide) }] : []),
    ];
  });
  protected readonly targets = computed(() => {
    const guide = this.shown();
    const all = shareTargets({
      title: guide ? guideTitle(guide) : '',
      url: this.document.location.href,
    });
    return this.options.share.flatMap((name) =>
      all
        .filter((target) => target.name === name)
        .map(({ url }) => ({ name, url, label: NAMES[name] })),
    );
  });

  private to(path: string, queryParams: Readonly<Record<string, string>> = {}) {
    const { market } = this.market();
    return this.router.createUrlTree([marketUrl(market, path)], {
      queryParams,
    });
  }
}
