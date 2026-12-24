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
import {
  EditorValues,
  RegionTerms as Terms,
  Versions,
  leftInAll,
  regionsIn,
  versionsIn,
  withRegions,
  withVersions,
} from '@marketplace/selling/editor/util';
import { PriceForm } from '../price-form/price-form';
import { RegionTerms } from '../region-terms/region-terms';
import { VersionMatrix } from '../version-matrix/version-matrix';

const written = (attributes: AttributeValues) =>
  JSON.stringify(attributes['variants'] ?? null);

/** How it is sold, in which versions, and where it is sent. */
@Component({
  selector: 'selling-sale-form',
  imports: [PriceForm, RegionTerms, TextPipe, VersionMatrix],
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
        <selling-region-terms
          [terms]="regions()"
          [amount]="values().amount"
          (changed)="setRegions($event)"
        />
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
    h3 {
      margin: 0;
      font: 600 1.125rem/1.3 var(--font-heading);
    }
  `,
})
export class SaleForm {
  private readonly market = inject(MarketStore);

  readonly values = input.required<EditorValues>();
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
}
