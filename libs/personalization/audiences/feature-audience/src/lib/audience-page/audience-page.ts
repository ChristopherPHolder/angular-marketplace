import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Segment,
  SegmentStatus,
  segmentTitle,
} from '@marketplace/entities/segment/model';
import {
  SegmentHighlight,
  SegmentInspector,
  SegmentLabel,
  SegmentTile,
  SegmentTitlePipe,
} from '@marketplace/entities/segment/ui';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import { AudiencePageFacts } from '../audience-page-facts/audience-page-facts';
import { AudiencePageStory } from '../audience-page-story/audience-page-story';

/** The conditions and growth of one group. */
@Component({
  selector: 'personalization-audience-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    AudiencePageFacts,
    AudiencePageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    SegmentHighlight,
    SegmentInspector,
    SegmentLabel,
    SegmentTile,
    SegmentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './audience-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AudiencePage {
  private readonly store = inject(AudiencesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('personalization.audiences.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly segment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.segment.hasValue() &&
    this.permissions.can('personalization.audiences.manage')
      ? this.store.steps(this.segment.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const segment = this.segment.hasValue()
        ? this.segment.value()
        : undefined;
      return {
        title: segment ? segmentTitle(segment) : 'Audience',
        description: segment?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: SegmentStatus): Promise<void> {
    const segment = this.segment.value();
    if (!segment) return;
    await this.moving.run(async () =>
      this.segment.set(await this.store.move(segment, status)),
    );
  }
  protected async save(changes: Partial<Segment>): Promise<void> {
    const segment = this.segment.value();
    if (!segment) return;
    await this.saving.run(async () =>
      this.segment.set(await this.store.change(segment.id, changes)),
    );
  }
}
