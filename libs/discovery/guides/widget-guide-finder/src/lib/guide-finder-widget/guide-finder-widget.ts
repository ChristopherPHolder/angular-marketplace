import { Component, computed, inject } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { SearchField } from '@marketplace/design-system/search-field';
import {
  GuidesStore,
  injectGuideAddress,
} from '@marketplace/discovery/guides/data-access';
import {
  GuideFinderOptions,
  readGuideFinderOptions,
} from '../guide-finder-options';

/** Words to look for, and what the guides are about. Leads to the page with all of them. */
@Component({
  selector: 'discovery-guide-finder-widget',
  imports: [Link, MarketLink, NumberPipe, SearchField, TextPipe],
  templateUrl: './guide-finder-widget.html',
  styleUrl: './guide-finder-widget.scss',
})
export class GuideFinderWidget {
  private readonly navigation = inject(Navigation);
  private readonly guides = inject(GuidesStore).list(() => ({
    filters: { status: 'published' },
    pageSize: 100,
  }));

  protected readonly options = readGuideFinderOptions(
    injectWidget<GuideFinderOptions>().options,
  );
  protected readonly address = injectGuideAddress();
  /** By name, with how many guides there are about each. */
  protected readonly topics = computed(() => {
    const counts = new Map<string, number>();
    const guides = this.guides.hasValue() ? this.guides.value().items : [];
    for (const { topic } of guides) {
      if (topic) counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
    return Array.from(counts, ([topic, count]) => ({ topic, count })).sort(
      (a, b) => a.topic.localeCompare(b.topic),
    );
  });

  protected look(text: string): void {
    const words = text.trim();
    if (words === this.address.text()) return;
    const query = words ? `?${new URLSearchParams({ q: words })}` : '';
    void this.navigation.open(`discovery/guides${query}`);
  }
}
