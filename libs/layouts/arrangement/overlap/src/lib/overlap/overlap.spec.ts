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
import { Overlap } from './overlap';
import { readOverlapOptions } from '../overlap-options';
import { OverlapSettings } from '../overlap-settings/overlap-settings';

describe(Overlap, () => {
  it('lays all other widgets over the first', async () => {
    mountOverlap(['picture', 'offer', 'terms']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About picture', 'About offer', 'About terms']);
    expect(getLayer('offer')).toEqual(['About offer', 'About terms']);
    expect(getLayer('picture')).toEqual(['About picture']);
  });

  it('shows a single widget without an empty card over it', async () => {
    mountOverlap(['picture']);

    await expect.poll(getVisibleTexts).toEqual(['About picture']);
    expect(document.querySelector('.on-top')).toBeNull();
  });

  it('overlaps as far as the market wants, sideways and upwards', async () => {
    mountOverlap(['picture', 'offer'], { overlap: 'large' });

    await expect.poll(getOverlap).toEqual({ columns: '4', pixels: '112px' });
  });

  it('replaces options it cannot use', () => {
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

  function getLayer(label: string) {
    const layer = screen.getByText(`About ${label}`).closest('.below, .on-top');
    return [...(layer?.querySelectorAll('p') ?? [])].map(
      (text) => text.textContent,
    );
  }

  function getOverlap() {
    const style = screen
      .getByText('About offer')
      .closest<HTMLElement>('.layers')?.style;
    return {
      columns: style?.getPropertyValue('--columns'),
      pixels: style?.getPropertyValue('--pixels'),
    };
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountOverlap(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [Overlap],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-overlap [items]="items()" [options]="options()" />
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
