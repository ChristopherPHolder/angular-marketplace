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
import { Stack } from './stack';
import { readStackOptions } from '../stack-options';
import { StackSettings } from '../stack-settings/stack-settings';

describe(Stack, () => {
  it('unfolds a long stack when asked to', async () => {
    mountStack(['photos', 'price', 'seller'], { foldAfter: 1 });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show 2 more' }),
    );

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
    expect(getFolded()).toEqual([]);
  });

  it('marks only what comes after the fold', async () => {
    mountStack(['photos', 'price', 'seller'], { foldAfter: 2 });

    await expect.poll(getFolded).toEqual(['About seller']);
  });

  it('never folds unless the market asks for it, or when nothing is left', async () => {
    mountStack(['photos', 'price'], { foldAfter: 2 });

    await expect.poll(getVisibleTexts).toEqual(['About photos', 'About price']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('replaces settings it cannot use', () => {
    expect(
      readStackOptions({ gap: 'huge', dividers: 'yes', foldAfter: -3 }),
    ).toEqual({ gap: 'medium', dividers: false, width: 'full', foldAfter: 0 });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ foldAfter: 4, note: 'ours' });

    await userEvent.selectOptions(
      await screen.findByLabelText('Distance between widgets'),
      'Large',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      foldAfter: 4,
      note: 'ours',
      gap: 'large',
    });
  });

  function getFolded() {
    return [...document.querySelectorAll('.folded')].map((item) =>
      item.textContent.trim(),
    );
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountStack(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(StackSettings, {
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
  imports: [Stack],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-stack [items]="items()" [options]="options()" />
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
