import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { SellerKind } from '@marketplace/entities/seller/model';
import { OnboardingStore } from '@marketplace/selling/onboarding/data-access';
import {
  ShopApplication,
  isComplete,
} from '@marketplace/selling/onboarding/util';

/** The least anybody has to say before they can sell. */
@Component({
  selector: 'selling-open-a-shop',
  imports: [Alert, Button, FormField, Input, Radio, RadioOption, TextPipe],
  templateUrl: './open-a-shop.html',
  styleUrl: './open-a-shop.scss',
})
export class OpenAShop {
  private readonly store = inject(OnboardingStore);

  protected readonly isReviewed = this.store.isReviewed;
  protected readonly kind = signal<SellerKind>('private');
  protected readonly name = signal('');
  protected readonly city = signal('');
  private readonly application = computed<ShopApplication>(() => ({
    kind: this.kind(),
    name: this.name().trim(),
    city: this.city().trim(),
  }));
  protected readonly isReady = computed(() => isComplete(this.application()));
  protected readonly work = new Attempt();

  protected choose(kind: string): void {
    this.kind.set(kind === 'professional' ? 'professional' : 'private');
  }

  protected send(): Promise<boolean> {
    return this.work.run(() => this.store.apply(this.application()));
  }
}
