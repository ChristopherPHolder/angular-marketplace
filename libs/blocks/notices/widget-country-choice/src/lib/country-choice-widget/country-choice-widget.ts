import {
  Component,
  DOCUMENT,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import {
  CountryChoiceOptions,
  readCountryChoiceOptions,
} from '../country-choice-options';

/**
 * The sites a market has in other countries. The one that fits the language of
 * the browser comes first.
 */
@Component({
  selector: 'blocks-country-choice-widget',
  imports: [BlockHeading, Icon, MarketLink, TextPipe],
  templateUrl: './country-choice-widget.html',
  styleUrl: './country-choice-widget.scss',
})
export class CountryChoiceWidget {
  private readonly widget = injectWidget<CountryChoiceOptions>();
  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly options = readCountryChoiceOptions(this.widget.options);
  /** Where people speak the languages of this browser: "de" is spoken in DE. */
  private readonly regions = signal<readonly string[]>([]);
  protected readonly suggested = computed(() =>
    this.regions()
      .map((region) =>
        this.options.countries.find(
          ({ code }) => code.toUpperCase() === region,
        ),
      )
      .find((country) => !!country),
  );

  constructor() {
    if (!this.options.suggests) return;
    afterNextRender(() =>
      this.regions.set(
        (this.window?.navigator.languages ?? []).flatMap(
          (language) => new Intl.Locale(language).maximize().region ?? [],
        ),
      ),
    );
  }
}
