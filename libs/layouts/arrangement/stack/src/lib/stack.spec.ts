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
import { StackDesktop } from './stack-desktop/stack-desktop';
import { readStackOptions } from './stack-options';
import { StackPhone } from './stack-phone/stack-phone';
import { StackSettings } from './stack-settings/stack-settings';
import { StackSkeleton } from './stack-skeleton/stack-skeleton';

describe('Stack', () => {
  it('shows every widget in order on a desktop, however many there are', async () => {
    mountStack(StackDesktop, ['photos', 'price', 'seller'], { foldAfter: 1 });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About photos', 'About price', 'About seller']);
  });

  it('folds a long stack on a phone until asked for the rest', async () => {
    mountStack(StackPhone, ['photos', 'price', 'seller'], { foldAfter: 1 });
    const more = await screen.findByRole('button', { name: 'Show 2 more' });
    expect(getVisibleTexts()).toEqual(['About photos']);

    await userEvent.click(more);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About photos', 'About price', 'About seller']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('never folds unless the market asks for it', async () => {
    mountStack(StackPhone, ['photos', 'price']);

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

  it('says that it is loading', async () => {
    TestBed.createComponent(StackSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountStack(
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
