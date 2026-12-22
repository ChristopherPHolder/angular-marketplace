import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SwiperSlide } from '../swiper-slide/swiper-slide';
import { Swiper } from './swiper';

describe(Swiper, () => {
  it('says which slide is which', async () => {
    mountSwiper();

    expect(await screen.findByRole('group', { name: '2 / 4' })).toHaveProperty(
      'textContent',
      'Trail runner',
    );
  });

  it('moves with its buttons and stops at the end', async () => {
    const { current } = mountSwiper();
    current.set(2);

    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));
    await expect.poll(currentDot).toBe('4 / 4');
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(current()).toBe(3);
  });

  it('moves with the keyboard', async () => {
    const { current } = mountSwiper();

    (await screen.findByRole('region', { name: 'Sneakers' })).focus();
    await userEvent.keyboard('{End}{ArrowLeft}');

    expect(current()).toBe(2);
  });

  it('leaves the keys of a field in a slide alone', async () => {
    const { current } = mountSwiper();

    (await screen.findByRole('textbox', { name: 'Offer' })).focus();
    await userEvent.keyboard('{End}{ArrowRight}');
    expect(current()).toBe(0);
  });

  it('goes to the page of a dot', async () => {
    const { current, itemsPerView } = mountSwiper();
    itemsPerView.set(2);

    await userEvent.click(await screen.findByRole('button', { name: '2 / 2' }));

    expect(current()).toBe(2);
  });

  it('skips slides that are hidden at this size', async () => {
    pretendLayout();
    const { hideFirst } = mountSwiper();

    hideFirst.set(true);

    expect(await screen.findByRole('button', { name: '3 / 3' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: '4 / 4' })).toBeNull();
    expect(screen.getByText('Trail runner').ariaLabel).toBe('1 / 3');
  });

  it('starts over when it plays by itself, until it is stopped', async () => {
    const user = useFakeTimers();
    const { current, autoplay } = mountSwiper();
    current.set(3);
    autoplay.set(1000);
    await vi.advanceTimersByTimeAsync(1100);
    expect(current()).toBe(0);

    await user.click(screen.getByRole('button', { name: 'Pause' }));
    await user.unhover(screen.getByRole('button', { name: 'Play' }));
    screen.getByRole('button', { name: 'Play' }).blur();
    await vi.advanceTimersByTimeAsync(5000);

    expect(current()).toBe(0);
  });

  it('waits while someone is looking at a slide', async () => {
    const user = useFakeTimers();
    const { current, autoplay } = mountSwiper();
    autoplay.set(1000);
    await vi.advanceTimersByTimeAsync(100);

    await user.hover(screen.getByText('Trail runner'));
    await vi.advanceTimersByTimeAsync(5000);
    expect(current()).toBe(0);

    await user.unhover(screen.getByText('Trail runner'));
    await vi.advanceTimersByTimeAsync(1100);
    expect(current()).toBe(1);
  });
});

@Component({
  imports: [Swiper, SwiperSlide],
  template: `
    <ds-swiper
      label="Sneakers"
      previousLabel="Previous"
      nextLabel="Next"
      pauseLabel="Pause"
      playLabel="Play"
      [itemsPerView]="itemsPerView()"
      [autoplay]="autoplay()"
      [(current)]="current"
    >
      <ds-swiper-slide [hidden]="hideFirst()"
        ><input aria-label="Offer" value="80"
      /></ds-swiper-slide>
      @for (name of ['Trail runner', 'High top', 'Slip-on']; track name) {
        <ds-swiper-slide>{{ name }}</ds-swiper-slide>
      }
    </ds-swiper>
  `,
})
class SwiperHost {
  readonly itemsPerView = signal(1);
  readonly autoplay = signal(0);
  readonly hideFirst = signal(false);
  readonly current = signal(0);
}

function mountSwiper() {
  return TestBed.createComponent(SwiperHost).componentInstance;
}

function currentDot() {
  return screen
    .getAllByRole('button')
    .find((button) => button.getAttribute('aria-current'))
    ?.getAttribute('aria-label');
}

function useFakeTimers() {
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.useRealTimers();
  });
  return userEvent.setup({ advanceTimers: vi.advanceTimersByTimeAsync });
}

/** jsdom has no layout, so every slide that isn't hidden gets the width of the swiper. */
function pretendLayout() {
  const width = 300;
  const shown = (element: Element) => !element.hasAttribute('hidden');
  const layout = {
    clientWidth: () => width,
    offsetWidth: (element: Element) => (shown(element) ? width : 0),
    offsetLeft: (element: Element) => {
      const siblings = [...(element.parentElement?.children ?? [])];
      return siblings.filter(shown).indexOf(element) * width;
    },
  };
  for (const [name, measure] of Object.entries(layout)) {
    const spy = vi
      .spyOn(HTMLElement.prototype, name as 'offsetWidth', 'get')
      .mockImplementation(function (this: HTMLElement) {
        return measure(this);
      });
    onTestFinished(() => spy.mockRestore());
  }
}
