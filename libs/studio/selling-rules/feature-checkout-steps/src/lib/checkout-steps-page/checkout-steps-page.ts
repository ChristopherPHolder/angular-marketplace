import { Component, computed, inject } from '@angular/core';
import { CheckoutStep } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { PAYMENT_WAYS } from '@marketplace/core/selling/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  DragHandle,
  DropArea,
  Dropped,
  DropPlace,
} from '@marketplace/design-system/drag-drop';
import { Icon } from '@marketplace/design-system/icon';
import { Switch } from '@marketplace/design-system/switch';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import {
  canPut,
  labelOf,
  leftOut,
  put,
  QuestionPlace,
  SellingRulesStore,
  withoutStep,
} from '@marketplace/studio/selling-rules/data-access';
import { moveItem } from '@marketplace/toolkit/collections';
import { CheckoutStepEditor } from '../checkout-step-editor/checkout-step-editor';

/** What buyers go through: drag the questions between the steps. */
@Component({
  selector: 'studio-checkout-steps-page',
  imports: [
    Alert,
    Button,
    Checkbox,
    CheckoutStepEditor,
    DraftEditor,
    DragHandle,
    DropArea,
    DropPlace,
    Icon,
    PageHeading,
    PageLayout,
    Slot,
    Switch,
    TextPipe,
  ],
  templateUrl: './checkout-steps-page.html',
  styleUrl: './checkout-steps-page.scss',
})
export class CheckoutStepsPage {
  protected readonly editing = editSections(
    'studio.selling-rules.manage',
    'selling',
  );
  protected readonly payments = PAYMENT_WAYS;
  protected readonly withoutStep = withoutStep;
  protected readonly labelOf = labelOf;
  protected readonly store = inject(SellingRulesStore);
  private readonly texts = inject(Texts);
  protected readonly unused = computed(() => leftOut(this.store.steps()));
  protected readonly asksAddress = computed(
    () => !this.unused().some(({ name }) => name === 'streetNumber'),
  );

  protected readonly fits = (from: QuestionPlace, to: QuestionPlace) =>
    canPut(this.store.steps(), from, to);
  protected readonly announce = (name: string, place?: string) =>
    place === undefined
      ? this.texts.text('{widget} is picked up. Choose a place.', {
          widget: name,
        })
      : `${name}: ${place}`;

  constructor() {
    describePage(() => ({
      title: 'Steps of the checkout',
      description:
        'What buyers are asked before they pay, in which order, and how they can pay.',
      isPrivate: true,
    }));
  }

  protected takes(way: string): boolean {
    const { payments } = this.store.checkout();
    return !payments?.length || payments.includes(way);
  }

  /** Without any, nobody could pay. */
  protected isLast(way: string): boolean {
    return this.payments.every(
      ({ value }) => this.takes(value) === (value === way),
    );
  }

  protected toggle(way: string): void {
    const taken = this.payments
      .map(({ value }) => value)
      .filter((value) => this.takes(value) !== (value === way));
    this.store.changeCheckout({
      payments: taken.length === this.payments.length ? undefined : taken,
    });
  }

  protected move({ item, place }: Dropped<QuestionPlace, QuestionPlace>): void {
    this.store.useSteps(put(this.store.steps(), item, place));
  }

  protected change(index: number, step: CheckoutStep): void {
    this.store.useSteps(
      this.store.steps().map((one, at) => (at === index ? step : one)),
    );
  }

  /** One place up. */
  protected raise(index: number): void {
    this.store.useSteps(moveItem(this.store.steps(), index, index - 1));
  }

  protected add(): void {
    this.store.useSteps([
      ...this.store.steps(),
      { name: this.texts.text('New step'), asks: [] },
    ]);
  }
}
