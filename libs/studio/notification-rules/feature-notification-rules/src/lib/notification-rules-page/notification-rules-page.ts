import { Component, computed, inject, resource } from '@angular/core';
import { NotificationRule } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BuildingBlocks,
  Choice,
  editSections,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { ChoiceRow, DraftEditor } from '@marketplace/studio/markets/ui';
import { groupBy } from '@marketplace/toolkit/collections';

type Show = NotificationRule['show'];

const PLACES: readonly (Choice & { readonly value: Show })[] = [
  { value: 'toast', label: 'A short message' },
  { value: 'banner', label: 'A banner that stays' },
  { value: 'inbox', label: 'Only in the inbox' },
  { value: 'nothing', label: 'Nothing' },
];
/** What a market does that says nothing. */
const USUAL: Show = 'toast';

/** What a market shows for everything that can happen in it. */
@Component({
  selector: 'studio-notification-rules-page',
  imports: [ChoiceRow, DraftEditor, PageHeading, PageLayout, Slot, TextPipe],
  templateUrl: './notification-rules-page.html',
  styleUrl: './notification-rules-page.scss',
})
export class NotificationRulesPage {
  protected readonly editing = editSections(
    'studio.notification-rules.manage',
    'notifications',
  );
  protected readonly places = PLACES;
  private readonly draft = inject(StudioDraft);
  private readonly blocks = inject(BuildingBlocks);
  protected readonly all = resource({ loader: () => this.blocks.all() });
  private readonly rules = computed(
    () => this.draft.configuration()?.notifications ?? [],
  );
  protected readonly groups = computed(() => {
    const before = this.draft.published()?.notifications ?? [];
    const topics = (this.all.hasValue() ? this.all.value().topics : []).map(
      ({ name }) => {
        const [about, happens = about] = name.split('.');
        const show = placeIn(this.rules(), name);
        const isChanged = show !== placeIn(before, name);
        return { name, about, label: toWords(happens), show, isChanged };
      },
    );
    return [...groupBy(topics, ({ about }) => about)].map(([name, topics]) => ({
      name,
      label: toWords(name),
      topics,
    }));
  });

  constructor() {
    describePage(() => ({
      title: 'Notifications',
      description:
        'What people see when something happens while they are here. All of it is in their inbox as well, unless you say nothing.',
      isPrivate: true,
    }));
  }

  protected choose(topic: string, value: string): void {
    const show = PLACES.find((place) => place.value === value)?.value;
    if (!show) return;
    const before = this.draft.published()?.notifications ?? [];
    const others = this.rules().filter((rule) => rule.topic !== topic);
    const isSaid = before.some((rule) => rule.topic === topic);
    const rules =
      isSaid || show !== USUAL ? [...others, { topic, show }] : others;
    // In the order of before, so choosing something back is no change.
    const place = ({ topic }: NotificationRule) =>
      before.findIndex((rule) => rule.topic === topic) + 1 || Infinity;
    this.draft.edit({
      notifications: rules.toSorted(
        (one, other) => place(one) - place(other) || 0,
      ),
    });
  }
}

const placeIn = (rules: readonly NotificationRule[], topic: string): Show =>
  rules.find((rule) => rule.topic === topic)?.show ?? USUAL;
