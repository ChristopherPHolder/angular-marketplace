import { NgTemplateOutlet } from '@angular/common';
import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Avatar } from '@marketplace/design-system/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import {
  GuidesStore,
  guideTopics,
} from '@marketplace/discovery/guides/data-access';
import { GUIDE_KIND } from '@marketplace/entities/guide/model';
import { GuideStory } from '@marketplace/entities/guide/ui';
import { SharedPicture } from '@marketplace/interactions/changing-page';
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
    GuideStory,
    Icon,
    Image,
    KindLabel,
    MarketLink,
    NgTemplateOutlet,
    SharedPicture,
    TextPipe,
    WidgetFrame,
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
  protected readonly guideKind = GUIDE_KIND;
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
      ...(guide ? [{ label: guide.title }] : []),
    ];
  });
  protected readonly targets = computed(() => {
    const guide = this.shown();
    const all = shareTargets({
      title: guide?.title ?? '',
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
