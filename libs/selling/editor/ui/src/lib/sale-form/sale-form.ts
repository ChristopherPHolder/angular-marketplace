import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeValues } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  RegionTerms as Terms,
  freeFromIn,
  regionsIn,
  withRegions,
} from '@marketplace/entities/listing/model';
import {
  EditorValues,
  Versions,
  leftInAll,
  versionsIn,
  withVersions,
} from '@marketplace/selling/editor/util';
import {
  ShippingProfile,
  withTermsOf,
} from '@marketplace/selling/shipping/util';
import { PriceForm } from '../price-form/price-form';
import { RegionTerms } from '@marketplace/selling/parts/ui';
import { VersionMatrix } from '../version-matrix/version-matrix';

const written = (attributes: AttributeValues) =>
  JSON.stringify(attributes['variants'] ?? null);

/** How it is sold, in which versions, and where it is sent. */
@Component({
  selector: 'selling-sale-form',
  imports: [
    Button,
    FormField,
    Input,
    PriceForm,
    RegionTerms,
    TextPipe,
    VersionMatrix,
  ],
  template: `<selling-price-form
      [values]="values()"
      [hasVersions]="hasVersions()"
      (changed)="changed.emit($event)"
    />
    @if (asks().versions !== false && values().saleMode !== 'auction') {
      <section>
        <h3>{{ 'Sizes, colours and versions' | text }}</h3>
        <selling-version-matrix
          [value]="versions()"
          [photos]="values().pictures.length"
          (changed)="setVersions($event)"
        />
      </section>
    }
    @if (asks().shipping !== false && values().saleMode !== 'contact') {
      <section>
        <h3>{{ 'Where you send it' | text }}</h3>
        @if (profiles().length) {
          <p>
            {{ 'The same as in one of your shipping profiles?' | text }}
            @for (profile of profiles(); track profile.id) {
              <button
                type="button"
                dsButton
                variant="secondary"
                size="small"
                (click)="takeFrom(profile)"
              >
                {{ profile.name }}
              </button>
            }
          </p>
        }
        <selling-region-terms
          [terms]="regions()"
          [amount]="values().amount"
          (changed)="setRegions($event)"
        />
        @if (regions().length) {
          <ds-form-field
            [label]="'Free from an order of' | text"
            [note]="values().currency || currency()"
            [help]="'Leave it empty when shipping is never free' | text"
          >
            <input
              dsInput
              type="number"
              inputmode="decimal"
              min="0"
              step="any"
              [value]="'' + (freeFrom() ?? '')"
              (change)="setFreeFrom($event)"
            />
          </ds-form-field>
        }
      </section>
    }`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 8);
    }
    section {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    ds-form-field {
      max-inline-size: 16rem;
    }
    h3 {
      margin: 0;
      font: 600 1.125rem/1.3 var(--font-heading);
    }
  `,
})
export class SaleForm {
  private readonly market = inject(MarketStore);

  readonly values = input.required<EditorValues>();
  /** What the seller wrote down once, for all they sell. */
  readonly profiles = input<readonly ShippingProfile[]>([]);
  readonly changed = output<Partial<EditorValues>>();

  protected readonly asks = computed(
    () => this.market.configuration().selling?.asks ?? {},
  );
  /** Also what no version has yet, such as a choice that is only a name so far. */
  protected readonly versions = linkedSignal<string, Versions>({
    source: () => written(this.values().attributes),
    computation: (told, previous) =>
      previous && told === written(withVersions({}, previous.value))
        ? previous.value
        : versionsIn(this.values().attributes),
  });
  protected readonly hasVersions = computed(
    () => this.versions().versions.length > 0,
  );
  protected readonly regions = computed(() =>
    regionsIn(this.values().attributes),
  );
  protected readonly freeFrom = computed(() =>
    freeFromIn(this.values().attributes),
  );
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );

  /** How many there are in all follows from the versions. */
  protected setVersions(versions: Versions): void {
    this.versions.set(versions);
    this.changed.emit({
      attributes: withVersions(this.values().attributes, versions),
      ...(versions.versions.length && { quantity: leftInAll(versions) }),
    });
  }

  protected setRegions(regions: readonly Terms[]): void {
    this.changed.emit({
      attributes: withRegions(this.values().attributes, regions),
    });
  }

  protected setFreeFrom(event: Event): void {
    const { 'ships-free-from': _, ...others } = this.values().attributes;
    const amount = Number((event.target as HTMLInputElement).value);
    this.changed.emit({
      attributes: withRegions(others, this.regions(), amount || undefined),
    });
  }

  protected takeFrom(profile: ShippingProfile): void {
    this.changed.emit({
      attributes: withTermsOf(this.values().attributes, profile),
    });
  }
}
