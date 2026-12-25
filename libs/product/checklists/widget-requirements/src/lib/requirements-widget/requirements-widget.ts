import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Link } from '@marketplace/design-system/link';
import { Progress } from '@marketplace/design-system/progress';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { MyChecklists } from '@marketplace/product/checklists/data-access';
import { REQUIREMENTS } from '../requirements-options';
import { whatItAsks } from '../what-it-asks';

/** What somebody needs before this is for them, to tick off. */
@Component({
  selector: 'product-requirements-widget',
  imports: [Checkbox, Frame, Link, MarketLink, Progress, TextPipe],
  templateUrl: './requirements-widget.html',
  styleUrl: './requirements-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class RequirementsWidget {
  private readonly checklists = inject(MyChecklists);
  protected readonly options = REQUIREMENTS.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.asked().length > 0,
  );

  private readonly asked = computed(() => {
    const { field, always } = this.options;
    const table = this.listing.lines(field);
    const words = table.columns.length ? [] : this.listing.texts(field);
    return whatItAsks(table, words, always);
  });
  private readonly tasks = computed(() =>
    this.checklists.tasksFor(
      this.listing.id() ?? '',
      this.asked().map(({ name }) => name),
    ),
  );
  protected readonly requirements = computed(() =>
    this.asked().map((one) => ({
      ...one,
      isDone: this.tasks().some(
        ({ name, isDone }) => name === one.name && isDone,
      ),
    })),
  );
  protected readonly needed = computed(() =>
    this.requirements().filter(({ isOptional }) => !isOptional),
  );
  protected readonly done = computed(
    () => this.needed().filter(({ isDone }) => isDone).length,
  );
  protected readonly isStarted = computed(() =>
    this.tasks().some(({ isDone }) => isDone),
  );

  protected tick(name: string, isDone: boolean): void {
    const listing = this.listing.listing();
    if (!listing) return;
    this.checklists.keep({
      listingId: listing.id,
      title: LISTING_KIND.titleOf(listing),
      tasks: this.tasks().map((task) =>
        task.name === name ? { ...task, isDone } : task,
      ),
    });
  }
}
