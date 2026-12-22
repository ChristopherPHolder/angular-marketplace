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
import { AddingChoice, AddingResponse } from '../adding-to-the-bag';
import { BagTarget } from '../bag-target/bag-target';
import { Adding } from './adding';

describe(Adding, () => {
  it.each([
    ['message', 'show-message'],
    ['open-the-bag', 'open-bag'],
    ['go-to-checkout', 'go-to-checkout'],
    ['count-on-the-button', 'announce'],
  ] as const)('answers "%s" with %s', async (choice, response) => {
    const { responded } = await mountListing(choice);

    await userEvent.click(getButton());

    await expect.poll(() => responded.mock.calls).toEqual([[response]]);
  });

  it('counts on the button, but never shows a zero', async () => {
    const { quantity } = await mountListing('count-on-the-button');
    quantity.set(120);
    await expect.poll(() => getButton().textContent.trim()).toBe('Add 99+');

    quantity.set(0);
    await expect.poll(() => getButton().textContent.trim()).toBe('Add');
  });

  it('waits for the picture to reach the bag, and cleans up after it', async () => {
    const { landed } = setUpFlying();
    const { responded } = await mountListing('fly-to-the-bag');

    await userEvent.click(getButton());
    expect(countPictures()).toBe(2);
    expect(responded).not.toHaveBeenCalled();

    landed.resolve();
    await expect.poll(() => responded.mock.calls).toEqual([['announce']]);
    expect(countPictures()).toBe(1);
  });

  it('shows a message when the bag has scrolled away', async () => {
    setUpFlying();
    const { responded } = await mountListing('fly-to-the-bag');
    screen.getByText('Bag').getBoundingClientRect = () =>
      ({ x: 10, y: -500, width: 50, height: 50 }) as DOMRect;

    await userEvent.click(getButton());

    await expect.poll(() => responded.mock.calls).toEqual([['show-message']]);
  });

  it('shows a message to people who want less movement', async () => {
    setUpFlying();
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { responded } = await mountListing('fly-to-the-bag');

    await userEvent.click(getButton());

    await expect.poll(() => responded.mock.calls).toEqual([['show-message']]);
  });

  const getButton = () => screen.getByRole('button', { name: /Add/ });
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

  async function mountListing(choice: AddingChoice) {
    const quantity = signal(1);
    const responded = vi.fn<(response: AddingResponse) => void>();
    TestBed.createComponent(Listing, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('quantity', quantity),
        outputBinding('responded', responded),
      ],
    });
    await screen.findByRole('button', { name: /Add/ });
    return { quantity, responded };
  }
});

@Component({
  selector: 'interaction-listing',
  imports: [Adding, BagTarget],
  template: `<span interactionBagTarget>Bag</span>
    <img #picture alt="Oak table" />
    <button
      type="button"
      #adding="interactionAdding"
      [interactionAdding]="choice()"
      [picture]="picture"
      [quantity]="quantity()"
      (click)="adding.celebrate()"
      (responded)="responded.emit($event)"
    >
      Add {{ adding.count() }}
    </button>`,
})
class Listing {
  readonly choice = input.required<AddingChoice>();
  readonly quantity = input(0);
  readonly responded = output<AddingResponse>();
}
