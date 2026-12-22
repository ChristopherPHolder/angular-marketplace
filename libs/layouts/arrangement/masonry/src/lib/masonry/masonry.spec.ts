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
import { Masonry } from './masonry';
import { readMasonryOptions } from '../masonry-options';
import { MasonrySettings } from '../masonry-settings/masonry-settings';

describe(Masonry, () => {
  it('shows all widgets in order, each once', async () => {
    mountMasonry(['boots', 'coat', 'scarf']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About boots', 'About coat', 'About scarf']);
  });

  it('hands what the market chose to CSS', async () => {
    mountMasonry(['boots'], { columnWidth: 320, onPhone: 'stack' });

    await expect
      .poll(() => getWall()?.style.getPropertyValue('--column-width'))
      .toBe('320px');
    expect(getWall()?.classList).toContain('stack');
  });

  it('replaces settings it cannot use', () => {
    expect(readMasonryOptions({ columnWidth: NaN, onPhone: 5 })).toEqual({
      gap: 'medium',
      columnWidth: 280,
      onPhone: 'lead-first',
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ gap: 'small' });
    const width = await screen.findByLabelText(/^Smallest width/);

    await userEvent.clear(width);
    await userEvent.type(width, '320');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      gap: 'small',
      columnWidth: 320,
    });
  });

  function getWall() {
    return screen.getByText('About boots').closest<HTMLElement>('.wall');
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountMasonry(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(MasonrySettings, {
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
  imports: [Masonry],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-masonry [items]="items()" [options]="options()" />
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
