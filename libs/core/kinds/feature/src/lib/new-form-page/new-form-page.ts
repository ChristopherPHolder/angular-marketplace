import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { camelName, draftFrom, stepsFor } from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { describeOpenPage, injectOpenPage, viewsOf } from '../open-page';
import { AskPage, CreatePage } from '../pages';

/** Something somebody fills in and sends: a question to a person, or a new one of a kind. */
@Component({
  selector: 'core-new-form-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './new-form-page.html',
})
export class NewFormPage {
  protected readonly open = injectOpenPage<AskPage | CreatePage>();
  protected readonly page = this.open.page;
  private readonly store = this.open.store;
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });

  private readonly views =
    this.page.page === 'create' ? viewsOf({}, this.open.about) : undefined;
  protected readonly link = this.views && this.open.linkFor(this.views);

  /** What it is about, from the address: `?listingId=demo:4`. */
  private readonly parameter =
    this.page.about && `${camelName({ name: this.page.about })}Id`;
  private readonly about = computed(() =>
    this.parameter
      ? (this.query().get(this.parameter) ?? undefined)
      : undefined,
  );
  protected readonly context = computed(
    (): Readonly<Record<string, string>> =>
      this.parameter ? { [this.parameter]: this.about() ?? '' } : {},
  );

  protected readonly flow = injectFormFlow(
    this.open.configName,
    this.page.page === 'ask'
      ? (this.page.steps ?? [{ name: this.page.title, schema: { fields: [] } }])
      : stepsFor(viewsOf({}, this.open.about).kind),
  );
  protected readonly createdId = signal('');

  constructor() {
    describeOpenPage(this.open);
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      if (!this.views) {
        await this.store.send(
          this.page.name,
          this.flow.answers(),
          this.about(),
        );
        return;
      }
      const { about } = this.page;
      const draft = draftFrom(this.views.kind, this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
        ...(about && { about: { [about]: this.about() ?? '' } }),
      });
      this.createdId.set((await this.store.add?.(draft))?.id ?? '');
    });
  }
}
