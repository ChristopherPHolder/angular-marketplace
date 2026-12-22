import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { Slider } from './slider';

describe(Slider, () => {
  it('follows the thumb and reports once it is let go', async () => {
    const { committedSpy, distance, getSlider } = mountSlider(250);
    const slider = await getSlider();

    slide(slider, 300);
    slide(slider, 350);
    expect(distance()).toBe(350);
    expect(committedSpy).not.toHaveBeenCalled();
    fireEvent.change(slider);

    expect(committedSpy).toHaveBeenCalledExactlyOnceWith(350);
  });

  it('starts at a value beyond the usual hundred', async () => {
    const { getSlider } = mountSlider(250);

    const slider = await getSlider();

    await expect.poll(() => slider.valueAsNumber).toBe(250);
  });

  it('says the value the way people do', async () => {
    const { getSlider } = mountSlider(250);

    const slider = await getSlider();

    await expect
      .poll(() => slider.getAttribute('aria-valuetext'))
      .toBe('250 km');
    expect(await screen.findByText('250 km')).toBeTruthy();
  });
});

/** What a browser does while somebody drags the thumb. */
function slide(slider: HTMLInputElement, value: number) {
  fireEvent.input(slider, { target: { value } });
}

function mountSlider(initialDistance: number) {
  const distance = signal(initialDistance);
  const committedSpy = vi.fn<(distance: number) => void>();

  TestBed.createComponent(Slider, {
    bindings: [
      twoWayBinding('value', distance),
      inputBinding('max', () => 500),
      inputBinding('step', () => 50),
      inputBinding('label', () => 'Distance'),
      inputBinding('format', () => (value: number) => `${value} km`),
      inputBinding('showValue', () => true),
      outputBinding('committed', committedSpy),
    ],
  });

  return {
    committedSpy,
    distance,
    getSlider: () =>
      screen.findByRole<HTMLInputElement>('slider', { name: 'Distance' }),
  };
}
