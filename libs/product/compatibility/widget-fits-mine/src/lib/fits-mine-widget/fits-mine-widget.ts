import { Component, computed, inject, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Link } from '@marketplace/design-system/link';
import { Select } from '@marketplace/design-system/select';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame, LinesTable } from '@marketplace/product/basics/ui';
import { MyThings } from '@marketplace/product/compatibility/data-access';
import { findFit } from '../find-fit';
import { FITS_MINE } from '../fits-mine-options';

/** Whether it fits what somebody owns, or what to tell us to find out. */
@Component({
  selector: 'product-fits-mine-widget',
  imports: [
    Accordion,
    AccordionItem,
    Alert,
    Button,
    FormField,
    Frame,
    LinesTable,
    Link,
    MarketLink,
    Select,
    TextPipe,
  ],
  templateUrl: './fits-mine-widget.html',
  styleUrl: './fits-mine-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class FitsMineWidget {
  private readonly texts = inject(Texts);
  private readonly things = inject(MyThings);
  protected readonly options = FITS_MINE.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.table().lines.length > 0,
  );

  protected readonly table = computed(() =>
    this.listing.lines(this.options.field),
  );
  private readonly kind = computed(
    () => this.things.kinds()[this.options.kind],
  );
  protected readonly mine = computed(() =>
    this.things.all().filter(({ kind }) => kind === this.options.kind),
  );
  protected readonly choices = computed(() =>
    this.mine().map(({ id, name }) => ({ value: id, label: name })),
  );
  /** The one they use most, until they pick another. */
  protected readonly chosen = linkedSignal(() => this.mine().at(0)?.id ?? '');

  protected readonly result = computed(() => {
    const thing = this.mine().find(({ id }) => id === this.chosen());
    if (!thing) return undefined;
    const facts = this.kind()?.attributes ?? [];
    const fit = findFit(
      this.table(),
      thing.says,
      facts.map(({ name }) => name),
      this.options.ranges.filter(({ fact }) => fact),
    );
    const { name } = thing;
    switch (fit.is) {
      case 'yes':
        return {
          tone: 'success' as const,
          text: this.texts.text(this.options.fits, { name }),
          notes: this.notesOf(fit.line),
        };
      case 'no':
        return {
          tone: 'danger' as const,
          text: this.texts.text(this.options.misses, { name }),
          notes: [],
        };
      case 'unsure':
        return {
          tone: 'warning' as const,
          text: this.texts.text('We need to know more about {name}: {facts}', {
            name,
            facts: facts
              .filter((fact) => fit.missing.includes(fact.name))
              .map(({ label }) => this.texts.text(label))
              .join(', '),
          }),
          notes: [],
          fill: thing.id,
        };
    }
  });

  /** What stands in columns that nothing was compared with. */
  private notesOf(line: Readonly<Record<string, string>>): readonly string[] {
    const compared = [
      ...(this.kind()?.attributes ?? []).map(({ name }) => name),
      ...this.options.ranges.flatMap(({ from, to }) => [from, to]),
    ];
    return this.table()
      .columns.filter(({ name }) => !compared.includes(name) && line[name])
      .map(({ name }) => line[name]);
  }
}
