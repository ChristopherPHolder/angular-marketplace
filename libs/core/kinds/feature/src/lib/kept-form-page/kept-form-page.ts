import { Component, ResourceRef, computed } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import {
  Thing,
  answersOf,
  camelName,
  changesFrom,
  oneStep,
  stepsFor,
} from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { describeOpenPage, injectOpenPage, viewsOf } from '../open-page';
import { ChangePage, SettingsPage } from '../pages';

/** What was filled in before, to change in one go: settings, or one that is there already. */
@Component({
  selector: 'core-kept-form-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './kept-form-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class KeptFormPage {
  protected readonly open = injectOpenPage<ChangePage | SettingsPage>();
  protected readonly page = this.open.page;
  private readonly store = this.open.store;
  private readonly id = injectRouteId();
  private readonly changing = this.changesOne();

  protected readonly kept: ResourceRef<object | undefined> =
    this.changing?.one ?? this.settings();
  protected readonly context = computed(
    (): Readonly<Record<string, string>> =>
      this.changing
        ? { [`${camelName(this.changing.kind)}Id`]: this.id() }
        : {},
  );
  protected readonly steps = oneStep(
    this.open.title,
    this.page.page === 'settings'
      ? this.page.steps
      : stepsFor(viewsOf({}, this.open.about).kind),
  );
  protected readonly questions = Math.min(
    5,
    this.steps[0].schema.fields.length,
  );
  protected readonly flow = injectFormFlow(this.open.configName, this.steps, {
    start: () => {
      const kept = this.kept.hasValue() ? this.kept.value() : undefined;
      if (!kept) return {};
      return this.changing
        ? answersOf(this.changing.kind, kept as Thing)
        : (kept as Readonly<Record<string, unknown>>);
    },
  });

  constructor() {
    describeOpenPage(this.open);
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const { changing } = this;
      const answers = this.flow.answers();
      if (!changing) return this.store.keep(this.page.name, answers);
      const one = changing.one.value();
      if (!one) return;
      const changes = changesFrom(changing.kind, answers, one);
      changing.one.set(await this.store.change?.(this.id(), changes));
    });
  }

  private changesOne() {
    const one =
      this.page.page === 'change' ? this.store.one?.(this.id) : undefined;
    return one && { one, kind: viewsOf({}, this.open.about).kind };
  }

  private settings() {
    return this.store.settings(this.page.name);
  }
}
