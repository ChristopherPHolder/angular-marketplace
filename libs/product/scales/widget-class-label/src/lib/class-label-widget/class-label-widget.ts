import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { colorBetween } from '@marketplace/product/basics/util';
import { CLASS_LABEL } from '../class-label-options';

/** The class something was put into by a rule, among all there are. */
@Component({
  selector: 'product-class-label-widget',
  imports: [Frame, TextPipe],
  templateUrl: './class-label-widget.html',
  styleUrl: './class-label-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ClassLabelWidget {
  private readonly widget = injectWidget();
  protected readonly design = this.widget.design ?? 'ladder';
  protected readonly options = CLASS_LABEL.read(this.widget.options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.marks().length > 0,
  );

  /** What was put into a class, and into which. */
  protected readonly marks = computed(() => {
    const { fields, classes } = this.options;
    const names = fields.length
      ? fields
      : (this.listing.kind()?.attributes.map(({ name }) => name) ?? []);
    return names.flatMap((name) => {
      const value = this.listing.text(name);
      const at = classes.findIndex((one) => one.name === value);
      const label = this.listing.field(name)?.label;
      return at < 0 || !label ? [] : [{ name, label, ...this.classAt(at) }];
    });
  });
  protected readonly steps = computed(() =>
    this.options.classes.map((_, at) => ({
      ...this.classAt(at),
      marks: this.marks().filter((mark) => mark.at === at),
    })),
  );

  private classAt(at: number) {
    const { classes } = this.options;
    const { name: letter, means } = classes[at];
    const color = colorBetween(1 - at / Math.max(1, classes.length - 1));
    return { at, letter, means, color };
  }
}
