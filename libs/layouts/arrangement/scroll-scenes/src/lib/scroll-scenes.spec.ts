import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  Type,
  computed,
  input,
  inputBinding,
  outputBinding,
  viewChildren,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { ScrollScenesDesktop } from './scroll-scenes-desktop/scroll-scenes-desktop';
import { readScrollScenesOptions } from './scroll-scenes-options';
import { ScrollScenesPhone } from './scroll-scenes-phone/scroll-scenes-phone';
import { ScrollScenesSettings } from './scroll-scenes-settings/scroll-scenes-settings';

describe('Scroll scenes', () => {
  it('takes people to any chapter on a desktop', async () => {
    mountScrollScenes(ScrollScenesDesktop, ['origin', 'craft', 'owners']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'owners' }),
    );

    await expect.poll(getCurrentChapter).toBe('owners');
    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'owners' }),
    );
  });

  it('follows the scene that scrolls into view', async () => {
    const { scrollTo } = setUpIntersections();
    mountScrollScenes(ScrollScenesDesktop, ['origin', 'craft', 'owners']);
    await expect.poll(getCurrentChapter).toBe('origin');

    scrollTo(screen.getByRole('region', { name: 'craft' }));

    await expect.poll(getCurrentChapter).toBe('craft');
  });

  it('leads from one scene to the next on a phone', async () => {
    mountScrollScenes(ScrollScenesPhone, ['origin', 'craft']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Next: craft' }),
    );

    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'craft' }),
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  it('shows only the scenes when the market wants no guide', async () => {
    mountScrollScenes(ScrollScenesPhone, ['origin', 'craft'], { guide: false });

    await expect.poll(getVisibleTexts).toEqual(['About origin', 'About craft']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ guide: false });

    await userEvent.selectOptions(
      await screen.findByLabelText('How a scene appears'),
      'Grow',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      guide: false,
      effect: 'scale',
    });
    expect(readScrollScenesOptions({ effect: 'explode', guide: null })).toEqual(
      { effect: 'fade', height: 'most', guide: true },
    );
  });

  function getCurrentChapter() {
    return screen.queryByRole('button', { current: true })?.textContent.trim();
  }

  /** jsdom has no layout, so the test says what is in view. */
  function setUpIntersections() {
    const observers = new Map<Element, IntersectionObserverCallback>();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(private readonly callback: IntersectionObserverCallback) {}
        observe(element: Element) {
          observers.set(element, this.callback);
        }
        disconnect() {
          observers.clear();
        }
      },
    );
    onTestFinished(() => void vi.unstubAllGlobals());
    return {
      scrollTo: (element: Element) =>
        observers.get(element)?.(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        ),
    };
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountScrollScenes(
    layout: Type<unknown>,
    labels: readonly string[],
    options: Options = {},
  ) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('layout', () => layout),
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ScrollScenesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return { optionsChange };
  }
});

@Component({
  selector: 'layout-page',
  imports: [NgComponentOutlet],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: { items: items(), options: options() }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
