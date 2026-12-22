import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ListingChoice } from './listing-choice';

describe(ListingChoice, () => {
  it('remembers in which order they were chosen', async () => {
    const { chosen } = mount();

    await userEvent.click(await findChoice(/^Chair/));
    await userEvent.click(await findChoice(/^Lamp/));
    expect(chosen()).toEqual(['demo:2', 'demo:1']);

    await userEvent.click(await findChoice(/^Chair/));
    expect(chosen()).toEqual(['demo:1']);
  });

  it('stops when every place is taken', async () => {
    mount(1);

    await userEvent.click(await findChoice(/^Lamp/));

    await expect
      .poll(() => screen.getByRole('checkbox', { name: /^Chair/ }))
      .toHaveProperty('disabled', true);
    expect(screen.getByText('1 of 1 chosen')).toBeInstanceOf(HTMLElement);
  });

  it('asks for others', async () => {
    const { searches } = mount();

    await userEvent.type(await screen.findByRole('searchbox'), 'desk');

    await expect.poll(() => searches.at(-1)).toBe('desk');
  });

  const findChoice = (name: RegExp) => screen.findByRole('checkbox', { name });

  function mount(most?: number) {
    const chosen = signal<readonly string[]>([]);
    const searches: string[] = [];
    const listings = [
      listingMother.build({ id: 'demo:1', title: 'Lamp' }),
      listingMother.build({ id: 'demo:2', title: 'Chair' }),
    ];
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    TestBed.createComponent(ListingChoice, {
      bindings: [
        inputBinding('listings', () => listings),
        inputBinding('most', () => most),
        twoWayBinding('chosen', chosen),
        outputBinding<string>('searched', (text) => searches.push(text)),
      ],
    });
    return { chosen, searches };
  }
});
