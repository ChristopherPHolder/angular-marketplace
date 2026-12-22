import { Component, Directive, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Movement } from './movement';

describe(Movement, () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ['0.3s', 300],
    [' 150ms', 150],
    ['fast', 200],
  ])('moves at the speed of the theme: "%s"', async (motion, duration) => {
    const { press, played } = mountButton(motion);

    await press();

    expect(played).toHaveBeenCalledExactlyOnceWith(
      expect.anything(),
      expect.objectContaining({ duration }),
    );
  });

  it('stays still when the theme has no movement', async () => {
    const { press, played } = mountButton('0s');

    await press();

    expect(played).not.toHaveBeenCalled();
  });

  it('stays still for people who asked for less movement', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { press, played } = mountButton('300ms');

    await press();

    expect(played).not.toHaveBeenCalled();
  });

  /** jsdom can't animate, so this keeps what it was asked to play. */
  function mountButton(motion: string) {
    TestBed.createComponent(Shop);
    const button = screen.getByRole('button');
    const played = vi.fn<HTMLElement['animate']>();
    button.animate = played;
    button.style.setProperty('--motion', motion);
    return { played, press: () => userEvent.click(button) };
  }
});

@Directive({
  selector: '[corePop]',
  hostDirectives: [Movement],
  host: { '(click)': "movement.enter('scale')" },
})
class Pop {
  protected readonly movement = inject(Movement);
}

@Component({
  selector: 'core-shop',
  imports: [Pop],
  template: `<button corePop type="button">Buy</button>`,
})
class Shop {}
