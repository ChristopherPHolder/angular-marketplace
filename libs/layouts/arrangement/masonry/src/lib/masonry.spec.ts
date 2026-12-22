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
import { MasonryDesktop } from './masonry-desktop/masonry-desktop';
import { readMasonryOptions } from './masonry-options';
import { MasonryPhone } from './masonry-phone/masonry-phone';
import { MasonrySettings } from './masonry-settings/masonry-settings';
import { MasonrySkeleton } from './masonry-skeleton/masonry-skeleton';

describe('Masonry', () => {
  it('starts with one large widget on a phone, above the wall', async () => {
    mountMasonry(MasonryPhone, ['boots', 'coat', 'scarf']);

    await expect.poll(getVisibleTexts).toHaveLength(3);

    expect(getNeighbors('boots')).toEqual(['About boots']);
    expect(getNeighbors('coat')).toEqual(['About coat', 'About scarf']);
  });

  it('puts every widget in the wall when the market wants no large one', async () => {
    mountMasonry(MasonryPhone, ['boots', 'coat'], { leadOnPhone: false });

    await expect
      .poll(() => getNeighbors('boots'))
      .toEqual(['About boots', 'About coat']);
  });

  it('keeps the order on a desktop', async () => {
    mountMasonry(MasonryDesktop, ['boots', 'coat', 'scarf']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About boots', 'About coat', 'About scarf']);
  });

  it('replaces settings it cannot use', () => {
    expect(
      readMasonryOptions({ columnWidth: Infinity, phoneColumns: 5 }),
    ).toEqual({
      gap: 'medium',
      columnWidth: 280,
      phoneColumns: 2,
      leadOnPhone: true,
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ gap: 'small' });
    const width = await screen.findByLabelText(/^Width of a column/);

    await userEvent.clear(width);
    await userEvent.type(width, '320');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      gap: 'small',
      columnWidth: 320,
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(MasonrySkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  /** The widgets that share a wall, or a place of their own, with this one. */
  function getNeighbors(label: string) {
    const brick = screen.getByText(`About ${label}`).parentElement;
    const place = brick?.className === 'lead' ? brick : brick?.parentElement;
    return [...(place?.querySelectorAll('p') ?? [])].map(
      (text) => text.textContent,
    );
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountMasonry(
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
