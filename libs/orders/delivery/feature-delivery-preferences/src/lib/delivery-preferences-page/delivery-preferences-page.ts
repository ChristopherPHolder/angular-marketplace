import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import {
  DeliveryPreferences,
  LeaveWith,
  readPreferences,
} from '@marketplace/orders/delivery/util';
import { DriverLabel } from '../driver-label/driver-label';
import { HomeTimes } from '../home-times/home-times';

interface Way {
  readonly value: LeaveWith;
  readonly label: string;
  readonly description: string;
  /** What to ask when somebody chose it. */
  readonly asks?: string;
}

const WAYS: readonly Way[] = [
  {
    value: 'neighbour',
    label: 'A neighbour',
    description: 'You find a card with their name.',
    asks: 'Which neighbour? Leave it empty for any.',
  },
  {
    value: 'safe-place',
    label: 'A safe place',
    description: 'It counts as delivered once it lies there.',
    asks: 'Where is it?',
  },
  {
    value: 'pickup-point',
    label: 'A pickup point',
    description: 'It waits there for seven days.',
  },
  {
    value: 'nobody',
    label: 'Nobody',
    description: 'The driver tries again on the next day, twice.',
  },
];

/** Who takes parcels, and when somebody is there. The label shows it at once. */
@Component({
  selector: 'orders-delivery-preferences-page',
  imports: [
    Alert,
    Button,
    DriverLabel,
    FormField,
    HomeTimes,
    Input,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Radio,
    RadioOption,
    Slot,
    TextPipe,
  ],
  templateUrl: './delivery-preferences-page.html',
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 8);
      max-inline-size: 44rem;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class DeliveryPreferencesPage {
  private readonly store = inject(DeliveryStore);

  protected readonly kept = this.store.settings('delivery-preferences');
  protected readonly preferences = linkedSignal(() =>
    readPreferences(this.kept.hasValue() ? this.kept.value() : undefined),
  );
  protected readonly ways = WAYS;
  protected readonly asks = computed(
    () =>
      WAYS.find(({ value }) => value === this.preferences().leaveWith)?.asks,
  );
  protected readonly isIncomplete = computed(() => {
    const { leaveWith, where } = this.preferences();
    return leaveWith === 'safe-place' && !where.trim();
  });
  protected readonly wasTried = signal(false);
  protected readonly wasKept = signal(false);
  protected readonly keeping = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Delivery preferences', isPrivate: true }));
  }

  protected change(changes: Partial<DeliveryPreferences>): void {
    this.preferences.update((all) => ({ ...all, ...changes }));
    this.wasKept.set(false);
  }

  protected leaveWith(value: string): void {
    const way = WAYS.find((one) => one.value === value);
    if (way) this.change({ leaveWith: way.value, where: '' });
  }

  protected async keep(event: Event): Promise<void> {
    event.preventDefault();
    this.wasTried.set(true);
    if (this.isIncomplete()) return;
    const isKept = await this.keeping.run(() =>
      this.store.keep('delivery-preferences', { ...this.preferences() }),
    );
    this.wasKept.set(isKept);
  }
}
