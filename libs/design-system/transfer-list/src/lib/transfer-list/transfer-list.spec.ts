import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TransferList } from './transfer-list';

describe(TransferList, () => {
  it('moves what is ticked to the chosen ones', async () => {
    const { value } = mountTransferList();

    await tick('Gallery');
    await tick('Price');
    await press('Add');

    expect(value()).toEqual(['reviews', 'gallery', 'price']);
    await expect
      .poll(() => getOptions('Shown'))
      .toEqual(['Reviews', 'Gallery', 'Price']);
  });

  it('moves it back', async () => {
    const { value } = mountTransferList();

    await tick('Reviews');
    await press('Remove');

    expect(value()).toEqual([]);
    await expect.poll(() => getOptions('Shown')).toEqual([]);
  });

  it('ticks everything that can be moved at once', async () => {
    const { value } = mountTransferList();
    const available = await screen.findByRole('group', { name: 'Hidden' });

    await userEvent.click(
      within(available).getByRole('checkbox', { name: /^Hidden/ }),
    );
    await press('Add');

    expect(value()).toEqual(['reviews', 'gallery', 'price']);
  });

  it('does not choose more than allowed', async () => {
    const { value, maxLength } = mountTransferList();
    maxLength.set(2);

    await tick('Gallery');
    await tick('Price');
    await press('Add');
    expect(value()).toEqual(['reviews']);

    await tick('Price');
    await press('Add');
    expect(value()).toEqual(['reviews', 'gallery']);
  });

  it('filters both lists', async () => {
    mountTransferList();

    await userEvent.type(
      await screen.findByRole('searchbox', { name: 'Search' }),
      're',
    );

    await expect.poll(() => getOptions('Hidden')).toEqual([]);
    expect(getOptions('Shown')).toEqual(['Reviews']);
  });
});

function mountTransferList() {
  const value = signal<readonly string[]>(['reviews']);
  const maxLength = signal(3);
  TestBed.createComponent(TransferList, {
    bindings: [
      inputBinding('options', () => [
        { value: 'gallery', label: 'Gallery' },
        { value: 'price', label: 'Price' },
        { value: 'reviews', label: 'Reviews' },
        { value: 'map', label: 'Map', disabled: true },
      ]),
      inputBinding('availableLabel', () => 'Hidden'),
      inputBinding('chosenLabel', () => 'Shown'),
      inputBinding('addLabel', () => 'Add'),
      inputBinding('removeLabel', () => 'Remove'),
      inputBinding('searchLabel', () => 'Search'),
      inputBinding('maxLength', maxLength),
      twoWayBinding('value', value),
    ],
  });
  return { value, maxLength };
}

async function tick(name: string) {
  await userEvent.click(await screen.findByRole('checkbox', { name }));
}

async function press(name: string) {
  await userEvent.click(await screen.findByRole('button', { name }));
}

function getOptions(list: string) {
  return within(screen.getByRole('group', { name: list }))
    .getAllByRole('listitem')
    .map((item) => item.textContent?.trim())
    .filter(Boolean);
}
