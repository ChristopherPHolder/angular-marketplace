import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WidgetChoice, WidgetToChoose } from './widget-choice';

const WIDGETS: readonly WidgetToChoose[] = [
  {
    name: 'listing/details/gallery',
    label: 'Gallery',
    module: 'listing/details',
    uses: 2,
  },
  { name: 'purchase/bag/buy-box', label: 'Buy box', module: 'purchase/bag' },
  {
    name: 'purchase/bag/bag-button',
    label: 'Bag button',
    module: 'purchase/bag',
    isOff: true,
  },
];

describe(WidgetChoice, () => {
  it('finds widgets by what they belong to', async () => {
    mountChoice();

    await userEvent.type(await screen.findByRole('searchbox'), 'bag b');

    await expect
      .poll(readChoices)
      .toEqual([
        expect.stringContaining('Buy box'),
        expect.stringContaining('Bag button'),
      ]);
  });

  it('says so when there is none', async () => {
    mountChoice();

    await userEvent.type(await screen.findByRole('searchbox'), 'teapot');

    await screen.findByText('There is no widget like that.');
  });

  it('gives back the name in the configuration', async () => {
    const chosen = mountChoice();

    await userEvent.click(
      await screen.findByRole('button', { name: /Gallery/ }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('listing/details/gallery');
  });

  const readChoices = () =>
    screen
      .queryAllByRole('listitem')
      .map(({ textContent }) => textContent.trim().replace(/\s+/g, ' '));

  function mountChoice() {
    const chosen = vi.fn<(name: string) => void>();
    TestBed.createComponent(WidgetChoice, {
      bindings: [
        inputBinding('widgets', () => WIDGETS),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
