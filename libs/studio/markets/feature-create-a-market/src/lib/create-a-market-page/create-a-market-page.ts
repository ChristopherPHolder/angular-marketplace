import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AgentAccess } from '@marketplace/core/actions/ui';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FieldProblem,
  FormSchema,
  FormValues,
  serverProblem,
} from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  BuildingBlocks,
  CURRENCIES,
  MarketsStore,
  NewMarket,
  SET_UP_PAGE,
} from '@marketplace/studio/markets/data-access';
import { slugify } from '@marketplace/toolkit/text';

const STEPS = SET_UP_PAGE.split('/');

/**
 * A new market, from a preset and a market that is there already. It is the
 * first step of setting one up: the others follow in the new market's studio.
 */
@Component({
  selector: 'studio-create-a-market-page',
  imports: [
    AgentAccess,
    Alert,
    ErrorMessage,
    PageHeading,
    PageLayout,
    SchemaForm,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './create-a-market-page.html',
  styleUrl: './create-a-market-page.scss',
})
export class CreateAMarketPage {
  private readonly store = inject(MarketsStore);
  private readonly router = inject(Router);
  private readonly languages = inject(BuildingBlocks).languages;
  protected readonly markets = this.store.markets();
  protected readonly presets = this.store.presets();
  protected readonly creating = new Attempt();
  /** Addresses that turned out to be somebody else's. */
  private readonly taken = signal<readonly string[]>([]);
  private readonly asked = signal('');

  protected readonly start: FormValues = {
    language: 'en',
    currency: 'EUR',
    like: inject(MarketStore).configuration().market,
  };
  protected readonly schema = computed((): FormSchema | undefined => {
    if (!this.markets.hasValue() || !this.presets.hasValue()) return undefined;
    const markets = this.markets.value();
    const presets = this.presets.value();
    return {
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 60 },
        {
          name: 'market',
          label: 'Address',
          type: 'text',
          max: 60,
          help: 'Such as “old-boats”. We make one from the name if you leave it empty.',
        },
        {
          name: 'description',
          label: 'What it is about',
          type: 'text',
          max: 200,
          required: true,
        },
        {
          name: 'language',
          label: 'Language',
          type: 'choice',
          required: true,
          options: this.languages,
        },
        {
          name: 'currency',
          label: 'Money',
          type: 'choice',
          required: true,
          options: CURRENCIES,
        },
        {
          name: 'preset',
          label: 'Looks like',
          type: 'choice',
          required: true,
          options: presets.map(({ name }) => ({
            value: name,
            label: toWords(name),
          })),
        },
        {
          name: 'like',
          label: 'Does business like',
          type: 'choice',
          required: true,
          help: 'It gets the same modules, things to sell, menu and colors.',
          options: markets.map(({ market, name }) => ({
            value: market,
            label: name,
          })),
        },
      ],
    };
  });
  protected readonly problems = computed((): readonly FieldProblem[] =>
    this.taken().includes(this.asked())
      ? [serverProblem('market', 'There is a market at this address already')]
      : [],
  );

  constructor() {
    describePage(() => ({
      title: 'Create a market',
      description:
        'Say what it is and what it starts from. Then you decide the rest step by step, and nobody sees it until you open it.',
      isPrivate: true,
    }));
  }

  protected async create(values: FormValues): Promise<void> {
    const market = slugify(`${values['market'] || values['name']}`);
    const wanted = { ...values, market } as unknown as NewMarket;
    this.asked.set(market);
    await this.creating.run(async () => {
      try {
        const created = await this.store.create(wanted);
        // Every other step is in the studio of the new market.
        await this.router.navigate(['/', created.market, ...STEPS]);
      } catch (error) {
        if ((error as ApiError).status === 409) {
          this.taken.update((taken) => [...taken, market]);
        }
        throw error;
      }
    });
  }
}
