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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Form, FormStatus, formTitle } from '@marketplace/entities/form/model';
import {
  FormHighlight,
  FormInspector,
  FormLabel,
  FormTile,
  FormTitlePipe,
} from '@marketplace/entities/form/ui';
import { ApplicationsStore } from '@marketplace/wholesale/applications/data-access';
import { DealerApplicationPageFacts } from '../dealer-application-page-facts/dealer-application-page-facts';
import { DealerApplicationPageStory } from '../dealer-application-page-story/dealer-application-page-story';

/** What one form asks, and who filled it in. */
@Component({
  selector: 'wholesale-dealer-application-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DealerApplicationPageFacts,
    DealerApplicationPageStory,
    Each,
    FormHighlight,
    FormInspector,
    FormLabel,
    FormTile,
    FormTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './dealer-application-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DealerApplicationPage {
  private readonly store = inject(ApplicationsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('wholesale.applications.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly form = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const form = this.form.hasValue() ? this.form.value() : undefined;
    return [
      { label: 'Opens', at: form?.opensAt },
      { label: 'Closes', at: form?.closesAt },
      { label: 'Changed', at: form?.updatedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.form.hasValue() &&
    this.permissions.can('wholesale.applications.manage')
      ? this.store.steps(this.form.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const form = this.form.hasValue() ? this.form.value() : undefined;
      return {
        title: form ? formTitle(form) : 'Dealer application',
        description: form?.intro,
        isPrivate: true,
      };
    });
  }

  protected async move(status: FormStatus): Promise<void> {
    const form = this.form.value();
    if (!form) return;
    await this.moving.run(async () =>
      this.form.set(await this.store.move(form, status)),
    );
  }
  protected async save(changes: Partial<Form>): Promise<void> {
    const form = this.form.value();
    if (!form) return;
    await this.saving.run(async () =>
      this.form.set(await this.store.change(form.id, changes)),
    );
  }
}
