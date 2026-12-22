import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  controlledPromise,
  fakeMediaQueries,
} from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AddingChoice, AddingResponse } from './adding';
import { AddingDirective } from './adding-directive';

describe(AddingDirective, () => {
  it.each([
    ['message', 'show-message'],
    ['open-the-bag', 'open-bag'],
    ['go-to-checkout', 'go-to-checkout'],
    ['count-on-the-button', 'announce-only'],
  ] as const)('answers "%s" with %s', async (choice, response) => {
    const { responded } = mountListing(choice);

    await userEvent.click(getButton());

    await expect.poll(() => responded.mock.calls).toEqual([[response]]);
  });

  it('counts on the button, but never shows a zero', async () => {
    const { quantity } = mountListing('count-on-the-button');
    quantity.set(120);
    await expect.poll(() => getButton().dataset['count']).toBe('99+');

    quantity.set(0);
    await expect.poll(() => getButton().dataset['count']).toBeUndefined();
  });

  it('waits for the picture to arrive, and cleans up after it', async () => {
    const { landed } = setUpFlying();
    const { responded } = mountListing('fly-to-the-bag');

    await userEvent.click(getButton());
    expect(countPictures()).toBe(2);
    expect(responded).not.toHaveBeenCalled();

    landed.resolve();
    await expect.poll(() => responded.mock.calls).toEqual([['announce-only']]);
    expect(countPictures()).toBe(1);
  });

  it('shows a message to people who asked for less movement', async () => {
    setUpFlying();
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { responded } = mountListing('fly-to-the-bag');

    await userEvent.click(getButton());

    await expect.poll(() => responded.mock.calls).toEqual([['show-message']]);
  });

  const getButton = () => screen.getByRole('button', { name: 'Add' });
  const countPictures = () => document.querySelectorAll('img').length;

  /** jsdom has no layout and no animations. */
  function setUpFlying() {
    const landed = controlledPromise();
    const place = { x: 10, y: 10, width: 50, height: 50 } as DOMRect;
    const { getBoundingClientRect, animate } = HTMLElement.prototype;
    HTMLElement.prototype.getBoundingClientRect = () => place;
    HTMLElement.prototype.animate = () =>
      ({ finished: landed.promise }) as unknown as Animation;
    onTestFinished(() => {
      Object.assign(HTMLElement.prototype, { getBoundingClientRect, animate });
    });
    return { landed };
  }

  function mountListing(choice: AddingChoice) {
    const quantity = signal(1);
    const responded = vi.fn<(response: AddingResponse) => void>();
    TestBed.createComponent(Listing, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('quantity', quantity),
        outputBinding('responded', responded),
      ],
    });
    return { quantity, responded };
  }
});

@Component({
  selector: 'interaction-listing',
  imports: [AddingDirective],
  template: `<span #bag>Bag</span>
    <img #picture alt="Oak table" />
    <button
      type="button"
      #adding="interactionAdding"
      [interactionAdding]="choice()"
      [quantity]="quantity()"
      (click)="adding.celebrate(picture, bag)"
      (responded)="responded.emit($event)"
    >
      Add
    </button>`,
})
class Listing {
  readonly choice = input.required<AddingChoice>();
  readonly quantity = input(0);
  readonly responded = output<AddingResponse>();
}
