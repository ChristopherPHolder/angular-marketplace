import { Component, computed, inject, input, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  MarketsStore,
  StudioDraft,
  Version,
} from '@marketplace/studio/markets/data-access';
import { BeforeAndAfter } from '@marketplace/studio/markets/ui';
import { PublishingStore } from '@marketplace/studio/publishing/data-access';
import { ChangeList } from '@marketplace/studio/publishing/ui';
import { sectionsOf } from '../sections-of';

/** What is different between an earlier version and another one, in words and as pages. */
@Component({
  selector: 'studio-version-comparison',
  imports: [
    BeforeAndAfter,
    ChangeList,
    ErrorMessage,
    FormField,
    Select,
    Skeleton,
    TextPipe,
  ],
  templateUrl: './version-comparison.html',
  styleUrl: './version-comparison.scss',
})
export class VersionComparison {
  readonly version = input.required<number>();
  /** The latest first. */
  readonly versions = input.required<readonly Version[]>();

  protected readonly draft = inject(StudioDraft);
  private readonly store = inject(PublishingStore);
  protected readonly pages = inject(MarketsStore).previewPages();
  /** Somebody's choice. Until then it is what people see now. */
  protected readonly other = signal<number | undefined>(undefined);
  protected readonly otherNumber = computed(() => {
    const all = this.versions()
      .map(({ number }) => number)
      .filter((number) => number !== this.version());
    return all.find((number) => number === this.other()) ?? all[0];
  });
  protected readonly otherName = computed(() => String(this.otherNumber()));

  protected readonly mine = this.draft.configurationOf(() => this.version());
  protected readonly others = this.draft.configurationOf(() =>
    this.otherNumber(),
  );
  protected readonly before = computed(() =>
    sectionsOf(this.mine.hasValue() ? this.mine.value() : undefined),
  );
  protected readonly after = computed(() =>
    sectionsOf(this.others.hasValue() ? this.others.value() : undefined),
  );
  protected readonly differences = computed(() =>
    this.mine.hasValue() && this.others.hasValue()
      ? this.store.difference(this.mine.value(), this.others.value())
      : undefined,
  );
}
