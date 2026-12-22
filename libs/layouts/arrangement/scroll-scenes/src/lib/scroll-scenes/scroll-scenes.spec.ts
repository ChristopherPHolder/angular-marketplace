import {
  Component,
  TemplateRef,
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
import { ScrollScenes } from './scroll-scenes';
import { readScrollScenesOptions } from '../scroll-scenes-options';
import { ScrollScenesSettings } from '../scroll-scenes-settings/scroll-scenes-settings';

describe(ScrollScenes, () => {
  it('takes people to any chapter', async () => {
    mountScrollScenes(['origin', 'craft', 'owners']);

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
    mountScrollScenes(['origin', 'craft', 'owners']);
    await expect.poll(getCurrentChapter).toBe('origin');

    scrollTo(screen.getByRole('region', { name: 'craft' }));

    await expect.poll(getCurrentChapter).toBe('craft');
  });

  it('leads from one scene to the next', async () => {
    mountScrollScenes(['origin', 'craft']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Next: craft' }),
    );

    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'craft' }),
    );
    expect(screen.queryByRole('button', { name: /^Next: origin/ })).toBeNull();
  });

  it('shows only the scenes when the market wants no guide', async () => {
    mountScrollScenes(['origin', 'craft'], { guide: false });

    expect(await screen.findAllByText(/^About/)).toHaveLength(2);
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

  function mountScrollScenes(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [ScrollScenes],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-scroll-scenes [items]="items()" [options]="options()" />
  `,
})
class Page {
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `item-${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
