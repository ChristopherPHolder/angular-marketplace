import { Component, computed, inject } from '@angular/core';
import { Kind, fieldNamed, writeValue } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordFrame } from '@marketplace/records/parts/ui';
import {
  fieldOf,
  injectRecords,
  requestFor,
} from '@marketplace/records/parts/util';
import { RECORD_SPOTLIGHT } from '../record-spotlight-options';

/** One thing worth a closer look, with a lot of room: the first one that fits. */
@Component({
  selector: 'records-record-spotlight-widget',
  imports: [Button, Icon, Image, MarketLink, RecordFrame, TextPipe],
  templateUrl: './record-spotlight-widget.html',
  styleUrl: './record-spotlight-widget.scss',
  host: {
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
  },
})
export class RecordSpotlightWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_SPOTLIGHT.read(this.widget.options);
  protected readonly feed = injectRecords(
    () =>
      Promise.all([
        loadRecordSource(this.options.kind),
        loadRecordViews(this.options.kind),
      ]),
    () => requestFor(this.options, 1, this.session.user()?.id),
  );
  private readonly texts = inject(Texts);

  protected readonly shown = computed(() => {
    const one = this.feed.items()?.[0];
    const kind: Kind | undefined = this.feed.views()?.kind;
    if (!one || !kind) return undefined;
    const { words, small, picture, page, link } = this.options;
    const written = (name: string) => {
      const field = fieldNamed(kind, name);
      const value = fieldOf(one, name);
      return field && value !== undefined
        ? writeValue(this.texts, field, value)
        : '';
    };
    return {
      icon: kind.icon,
      name: kind.titleOf(one),
      words: written(words),
      small: written(small),
      picture: fieldOf(one, `${picture}.src`) as string | undefined,
      path: page || (link && `${link}/${one.id}`),
    };
  });
}
