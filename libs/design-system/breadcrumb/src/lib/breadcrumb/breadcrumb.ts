import {
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  afterNextRender,
} from '@angular/core';
import { RouterLink, UrlTree } from '@angular/router';

export interface BreadcrumbItem {
  readonly label: string;
  /** Where it leads, for the router. With a query it is a `UrlTree`. The page itself needs none. */
  readonly link?: string | readonly string[] | UrlTree;
}

/** The way back up, from the first page to this one. */
@Component({
  selector: 'ds-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {
  readonly label = input.required<string>();
  readonly items = input.required<readonly BreadcrumbItem[]>();
  /** Names the button that shows the steps left out of a long trail. */
  readonly moreLabel = input.required<string>();
  /** A longer trail leaves out the middle until someone asks for it. */
  readonly limit = input(4);

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  private readonly expanded = linkedSignal({
    source: this.items,
    computation: () => false,
  });
  protected readonly shortened = computed(
    () => !this.expanded() && this.items().length > Math.max(3, this.limit()),
  );
  protected readonly first = computed(() =>
    this.shortened() ? this.items().slice(0, 1) : [],
  );
  protected readonly rest = computed(() =>
    this.shortened() ? this.items().slice(-2) : this.items(),
  );

  protected showAll(): void {
    this.expanded.set(true);
    // The button is gone now, so focus moves to the first step it hid.
    afterNextRender(
      { read: () => this.host.querySelectorAll('a')[1]?.focus() },
      { injector: this.injector },
    );
  }
}
