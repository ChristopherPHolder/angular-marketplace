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
import { SwiperDesktop } from './swiper-desktop/swiper-desktop';
import { readSwiperOptions } from './swiper-options';
import { SwiperPhone } from './swiper-phone/swiper-phone';
import { SwiperSettings } from './swiper-settings/swiper-settings';

describe('Swiper', () => {
  it('moves one widget at a time with the buttons on a phone', async () => {
    mountSwiper(SwiperPhone, ['one', 'two', 'three']);
    expect(await screen.findByText('1 of 3')).toBeTruthy();
    expect(getButton('Previous').disabled).toBe(true);

    await userEvent.click(getButton('Next'));
    await userEvent.click(getButton('Next'));

    expect(await screen.findByText('3 of 3')).toBeTruthy();
    await expect.poll(() => getButton('Next').disabled).toBe(true);
  });

  it('moves a whole view at a time on a desktop, up to the last widget', async () => {
    mountSwiper(SwiperDesktop, ['a', 'b', 'c', 'd', 'e'], { perView: 3 });
    await screen.findByRole('group', { name: '5 items' });

    await userEvent.click(getButton('Next'));

    await expect.poll(() => getButton('Next').disabled).toBe(true);
    expect(getButton('Previous').disabled).toBe(false);
  });

  it('has no buttons when everything fits', async () => {
    mountSwiper(SwiperDesktop, ['one', 'two']);

    await expect.poll(getVisibleTexts).toEqual(['About one', 'About two']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('moves by itself until someone pauses it', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    onTestFinished(() => void vi.useRealTimers());
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    mountSwiper(SwiperPhone, ['one', 'two', 'three'], { everySeconds: 5 });
    await screen.findByText('1 of 3');

    await vi.advanceTimersByTimeAsync(5000);
    expect(await screen.findByText('2 of 3')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Pause' }));
    await vi.advanceTimersByTimeAsync(20_000);

    expect(await screen.findByRole('button', { name: 'Play' })).toBeTruthy();
    expect(screen.getByText('2 of 3')).toBeTruthy();
  });

  it('takes one number for both screens, or one for each', () => {
    expect(readSwiperOptions({ perView: 2 }).perView).toEqual({
      phone: 2,
      desktop: 2,
    });
    expect(
      readSwiperOptions({ perView: { phone: 1.5, desktop: 'many' } }).perView,
    ).toEqual({ phone: 1.5, desktop: 4 });
    expect(readSwiperOptions({ perView: null }).perView).toEqual({
      phone: 1.2,
      desktop: 4,
    });
  });

  it('changes how many are in view on one screen only', async () => {
    const { optionsChange } = mountSettings({ perView: 2 });
    const field = await screen.findByLabelText('Widgets in view on a desktop');

    await userEvent.clear(field);
    await userEvent.type(field, '5');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenLastCalledWith({
      perView: { phone: 2, desktop: 5 },
    });
  });

  function getButton(name: string) {
    return screen.getByRole<HTMLButtonElement>('button', { name });
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountSwiper(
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
