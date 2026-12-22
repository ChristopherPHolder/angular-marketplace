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
import { OverlapDesktop } from './overlap-desktop/overlap-desktop';
import { readOverlapOptions } from './overlap-options';
import { OverlapPhone } from './overlap-phone/overlap-phone';
import { OverlapSettings } from './overlap-settings/overlap-settings';
import { OverlapSkeleton } from './overlap-skeleton/overlap-skeleton';

describe('Overlap', () => {
  it('lays all other widgets over the first on a desktop', async () => {
    mountOverlap(OverlapDesktop, ['picture', 'offer', 'terms']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About picture', 'About offer', 'About terms']);
    expect(getLayer('offer')).toEqual(['About offer', 'About terms']);
    expect(getLayer('picture')).toEqual(['About picture']);
  });

  it('shows a single widget without an empty card over it', async () => {
    mountOverlap(OverlapDesktop, ['picture']);

    await expect.poll(getVisibleTexts).toEqual(['About picture']);
    expect(document.querySelector('.on-top')).toBeNull();
  });

  it('pulls the next widget further up on a phone when they overlap more', async () => {
    mountOverlap(OverlapPhone, ['picture', 'offer'], { overlap: 'large' });

    await expect.poll(getPull).toBe('112px');
  });

  it('replaces settings it cannot use', () => {
    expect(
      readOverlapOptions({ side: 'top', align: 'end', framed: 0 }),
    ).toEqual({ side: 'end', align: 'end', overlap: 'medium', framed: true });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ side: 'start' });

    await userEvent.selectOptions(
      await screen.findByLabelText('How far they overlap'),
      'A little',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'start',
      overlap: 'small',
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(OverlapSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getLayer(label: string) {
    const layer = screen.getByText(`About ${label}`).closest('.below, .on-top');
    return [...(layer?.querySelectorAll('p') ?? [])].map(
      (text) => text.textContent,
    );
  }

  function getPull() {
    const layout = screen.getByText('About offer').closest('[style]');
    return (layout as HTMLElement | null)?.style.getPropertyValue('--overlap');
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountOverlap(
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
    TestBed.createComponent(OverlapSettings, {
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
