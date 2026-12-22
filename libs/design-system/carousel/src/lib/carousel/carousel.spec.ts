import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CarouselSlide } from '../carousel-slide/carousel-slide';
import { Carousel } from './carousel';

describe(Carousel, () => {
  it('goes through the slides and stops at the end', async () => {
    const { index, press } = await mountCarousel();

    await press('Next');
    await press('Next');
    await press('Next');

    expect(index()).toBe(2);
    await expect
      .poll(() => screen.getByRole('button', { name: 'Next' }).ariaDisabled)
      .toBe('true');
  });

  it('jumps to a slide by its dot', async () => {
    const { index, press, getCurrentDot } = await mountCarousel();

    await press('Go to 3');

    expect(index()).toBe(2);
    await expect.poll(getCurrentDot).toBe('Go to 3');
  });

  it('listens to the arrow keys', async () => {
    const { index } = await mountCarousel();
    screen.getByRole('group', { name: 'Photos' }).focus();

    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}');

    expect(index()).toBe(1);
  });

  it('needs no controls for a single slide', async () => {
    const { photos } = await mountCarousel();

    photos.set(['Front']);

    await expect.poll(() => screen.queryAllByRole('button')).toEqual([]);
  });
});

async function mountCarousel() {
  const index = signal(0);
  const photos = signal(['Front', 'Back', 'Sole']);

  @Component({
    imports: [Carousel, CarouselSlide],
    template: `<ds-carousel
      label="Photos"
      previousLabel="Previous"
      nextLabel="Next"
      [dotLabel]="nameDot"
      [(index)]="index"
    >
      @for (photo of photos(); track photo) {
        <ds-carousel-slide [label]="photo">{{ photo }}</ds-carousel-slide>
      }
    </ds-carousel>`,
  })
  class Host {
    protected readonly index = index;
    protected readonly photos = photos;
    protected readonly nameDot = (stop: number) => `Go to ${stop}`;
  }

  TestBed.createComponent(Host);
  await screen.findByRole('button', { name: 'Go to 3' });

  return {
    index,
    photos,
    press: (name: string) =>
      userEvent.click(screen.getByRole('button', { name })),
    getCurrentDot: () =>
      screen
        .getAllByRole('button')
        .find((button) => button.hasAttribute('aria-current'))?.ariaLabel,
  };
}
