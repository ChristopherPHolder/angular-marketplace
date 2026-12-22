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
import { Swiper } from './swiper';
import { readSwiperOptions } from '../swiper-options';
import { SwiperSettings } from '../swiper-settings/swiper-settings';

describe(Swiper, () => {
  it('shows all widgets in order, each once', async () => {
    mountSwiper(['one', 'two', 'three']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About one', 'About two', 'About three']);
    expect(screen.getByRole('region', { name: '3 items' })).toBeTruthy();
  });

  it('goes to the next widget and back with buttons', async () => {
    mountSwiper(['one', 'two']);

    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));
    await expect.poll(getDisabledButtons).toEqual(['Next']);
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));

    await expect.poll(getDisabledButtons).toEqual(['Previous']);
  });

  it('can be paused when it moves by itself', async () => {
    mountSwiper(['one', 'two', 'three'], { everySeconds: 5 });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    expect(await screen.findByRole('button', { name: 'Play' })).toBeTruthy();
  });

  it('replaces options it cannot use', () => {
    expect(
      readSwiperOptions({
        perView: 'many',
        perViewOnPhone: 0,
        everySeconds: 5,
      }),
    ).toEqual({
      gap: 'medium',
      perView: 4,
      perViewOnPhone: 1,
      dots: true,
      everySeconds: 5,
    });
  });

  it('changes how many are in view on a phone only', async () => {
    const { optionsChange } = mountSettings({ perView: 2 });
    const field = await screen.findByLabelText('Widgets in view on a phone');

    await userEvent.clear(field);
    await userEvent.type(field, '1.5');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenLastCalledWith({
      perView: 2,
      perViewOnPhone: 1.5,
    });
  });

  function getDisabledButtons() {
    return screen
      .getAllByRole('button', { name: /Next|Previous/ })
      .filter((button) => button.getAttribute('aria-disabled') === 'true')
      .map((button) => button.getAttribute('aria-label'));
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountSwiper(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SwiperSettings, {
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
  imports: [Swiper],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-swiper [items]="items()" [options]="options()" />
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
