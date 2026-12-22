import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  LayoutSettings,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { LayoutKind, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { LayoutChoice } from '@marketplace/studio/layouts/ui';
import { SaveBar } from '@marketplace/studio/markets/ui';

const KINDS: readonly LayoutKind[] = [
  'landing',
  'results',
  'details',
  'checkout',
  'personal',
];

/** The template of one page: where its widgets can go. */
@Component({
  selector: 'studio-choose-a-page-template-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    LayoutChoice,
    LayoutSettings,
    MarketLink,
    PageHeading,
    PageLayout,
    SaveBar,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './choose-a-page-template-page.html',
  styleUrl: './choose-a-page-template-page.scss',
})
export class ChooseAPageTemplatePage {
  /** From the address, such as `?pageName=search/results/results`. */
  readonly pageName = input<string>();

  protected readonly store = inject(LayoutsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.layouts.manage'),
  );
  protected readonly saving = new Attempt();
  /** Ones made for another kind of page work as well, but suit it less. */
  protected readonly isEverythingShown = signal(false);

  protected readonly groups = computed(() => {
    const suits = this.store.page()?.block.kind ?? 'landing';
    const current = this.store.kind();
    const kinds = [suits, ...KINDS.filter((kind) => kind !== suits)];
    return kinds
      .filter(
        (kind) =>
          kind === suits || kind === current || this.isEverythingShown(),
      )
      .map((kind) => ({
        kind,
        label:
          kind === suits
            ? 'Made for this page'
            : `For ${KIND_LABELS[kind] ?? toWords(kind)}`,
        layouts: this.store
          .layoutsOf(kind)
          .map(({ name, label }) => ({ value: name, label })),
      }));
  });
  protected readonly chosen = computed(() => this.store.page()?.template);
  protected readonly options = this.store.options(() => this.chosen());

  constructor() {
    describePage(() => ({
      title: 'Choose a page template',
      description: 'Where the widgets of a page can go.',
      isPrivate: true,
    }));
    effect(() => this.store.open(this.pageName()));
  }

  protected choose(kind: LayoutKind, name: string | undefined): void {
    const template = this.store
      .layoutsOf(kind)
      .find((layout) => layout.name === name);
    if (template) this.store.chooseTemplate(template);
  }

  protected save(): void {
    void this.saving.run(() => this.store.savePages());
  }
}

const KIND_LABELS: Partial<Record<LayoutKind, string>> = {
  landing: 'first pages',
  results: 'lists and results',
  details: 'the page of one thing',
  checkout: 'things done step by step',
  personal: 'the pages of a person',
};
