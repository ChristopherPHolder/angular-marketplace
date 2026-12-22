import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SceneInView } from '../scene-in-view';
import {
  SCENE_HEIGHTS,
  SCROLL_SCENES_DEFAULTS,
  readScrollScenesOptions,
} from '../scroll-scenes-options';

/**
 * A list of chapters stays beside the scenes, shows where you are and takes you anywhere.
 * In a narrow place it is a thin line at the top, and each scene leads to the next.
 */
@Component({
  selector: 'layout-scroll-scenes',
  imports: [NgTemplateOutlet, Only, SceneInView, TextPipe],
  templateUrl: './scroll-scenes.html',
  styleUrl: './scroll-scenes.scss',
})
export class ScrollScenes {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(SCROLL_SCENES_DEFAULTS, {
    transform: readScrollScenesOptions,
  });

  protected readonly heights = SCENE_HEIGHTS;
  protected readonly current = signal(0);
  private readonly scenes = viewChildren<ElementRef<HTMLElement>>('scene');

  /** The next one a phone has. Only a narrow place shows the way there. */
  protected after(index: number): LayoutItem | undefined {
    return this.items().find(
      ({ only }, other) => other > index && only !== 'desktop',
    );
  }

  protected go(item: LayoutItem): void {
    const index = this.items().indexOf(item);
    this.current.set(index);
    const scene = this.scenes()[index]?.nativeElement;
    scene?.focus({ preventScroll: true });
    // Missing in tests, which have no layout.
    scene?.scrollIntoView?.();
  }
}
