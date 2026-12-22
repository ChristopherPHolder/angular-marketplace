import {
  DOCUMENT,
  Directive,
  ElementRef,
  afterRenderEffect,
  inject,
  output,
} from '@angular/core';

/** Says when a scene reaches the middle of the screen. */
@Directive({ selector: '[layoutSceneInView]' })
export class SceneInView {
  readonly layoutSceneInView = output<void>();

  constructor() {
    const scene: HTMLElement = inject(ElementRef).nativeElement;
    const window = inject(DOCUMENT).defaultView;
    afterRenderEffect((onCleanup) => {
      if (!window?.IntersectionObserver) return;
      const observer = new window.IntersectionObserver(
        ([{ isIntersecting }]) => {
          if (isIntersecting) this.layoutSceneInView.emit();
        },
        { rootMargin: '-50% 0px' },
      );
      observer.observe(scene);
      onCleanup(() => observer.disconnect());
    });
  }
}
