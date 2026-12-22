import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SceneInView } from '../scene-in-view';
import {
  SCENE_HEIGHTS,
  readScrollScenesOptions,
} from '../scroll-scenes-options';

/** A list of chapters stays beside the scenes, shows where you are and takes you anywhere. */
@Component({
  selector: 'layout-scroll-scenes-desktop',
  imports: [NgTemplateOutlet, SceneInView, TextPipe],
  templateUrl: './scroll-scenes-desktop.html',
  styleUrl: './scroll-scenes-desktop.scss',
  host: { '[style.--height.vh]': 'height()' },
})
export class ScrollScenesDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readScrollScenesOptions(this.options()),
  );
  protected readonly height = computed(
    () => SCENE_HEIGHTS[this.settings().height],
  );
  protected readonly current = signal(0);
  private readonly scenes = viewChildren<ElementRef<HTMLElement>>('scene');

  protected go(index: number): void {
    this.current.set(index);
    const scene = this.scenes()[index]?.nativeElement;
    scene?.focus({ preventScroll: true });
    // Missing in tests, which have no layout.
    scene?.scrollIntoView?.();
  }
}
