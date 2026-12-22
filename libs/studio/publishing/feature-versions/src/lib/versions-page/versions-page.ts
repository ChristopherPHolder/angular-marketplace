import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { SECTION_OWNERS } from '@marketplace/studio/publishing/data-access';
import { uniqueBy } from '@marketplace/toolkit/collections';
import { VersionComparison } from '../version-comparison/version-comparison';

/** Each part of the studio once, whatever it looks after. */
const PARTS = uniqueBy(Object.values(SECTION_OWNERS), ({ domain }) => domain);

/** Every version that was published, and what makes two of them different. */
@Component({
  selector: 'studio-versions-page',
  imports: [
    Alert,
    Badge,
    Button,
    EmptyState,
    ErrorMessage,
    FormField,
    MarketLink,
    PageHeading,
    PageLayout,
    Select,
    Skeleton,
    Slot,
    TextPipe,
    VersionComparison,
  ],
  templateUrl: './versions-page.html',
  styleUrl: './versions-page.scss',
})
export class VersionsPage {
  /** From the address, such as `?part=studio/layouts`. */
  readonly part = input<string>();

  private readonly draft = inject(StudioDraft);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  protected readonly parts = PARTS;
  protected readonly canPublish = computed(() =>
    this.permissions.can('studio.publishing.manage'),
  );
  protected readonly chosenPart = linkedSignal(() => this.part() ?? '');
  /** The version somebody compares. */
  protected readonly opened = signal<number | undefined>(undefined);
  protected readonly restoring = new Attempt();
  protected readonly restored = signal<number | undefined>(undefined);

  protected readonly versions = this.draft.versions();
  protected readonly all = computed(() =>
    this.versions.hasValue() ? this.versions.value() : [],
  );
  protected readonly rows = computed(() => {
    if (!this.versions.hasValue()) return undefined;
    const all = this.all();
    const part = this.chosenPart();
    return all
      .filter(
        ({ sections, by }) =>
          !part ||
          !by ||
          sections.some((section) => SECTION_OWNERS[section]?.domain === part),
      )
      .map((version) => ({
        ...version,
        isLive: version.number === all[0].number,
        date: this.texts.date(version.publishedAt),
        changed: version.sections
          .map((section) =>
            this.texts.text(SECTION_OWNERS[section]?.label ?? section),
          )
          .join(', '),
      }));
  });

  constructor() {
    describePage(() => ({
      title: 'Versions',
      description:
        'Everything people ever saw here. Compare any two, and go back to one that was better.',
      isPrivate: true,
    }));
  }

  protected async restore(number: number): Promise<void> {
    this.restored.set(undefined);
    await this.restoring.run(async () => {
      await this.draft.restore(number);
      this.restored.set(number);
    });
  }
}
