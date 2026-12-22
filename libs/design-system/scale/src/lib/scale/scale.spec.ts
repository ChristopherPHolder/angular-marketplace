import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Scale } from './scale';

describe(Scale, () => {
  it('names every level, the lowest first', async () => {
    mountScale();
    await screen.findByRole('list', { name: 'Condition' });

    expect(
      screen.getAllByRole('listitem').map((level) => level.textContent.trim()),
    ).toEqual(['Worn', 'Good', 'Like new']);
  });

  it('marks the level it is at, and only that one', async () => {
    const { current } = mountScale();
    await screen.findByText('Good');

    current.set(2);

    await expect.poll(readMarked).toEqual(['Like new']);
  });

  it('marks nothing beyond its levels', async () => {
    const { current } = mountScale();
    await screen.findByText('Good');

    current.set(7);

    await expect.poll(readMarked).toEqual([]);
  });
});

function mountScale() {
  const current = signal(1);
  TestBed.createComponent(Scale, {
    bindings: [
      inputBinding('label', () => 'Condition'),
      inputBinding('levels', () => ['Worn', 'Good', 'Like new']),
      inputBinding('current', current),
    ],
  });
  return { current };
}

function readMarked() {
  return screen
    .queryAllByRole('listitem', { current: true })
    .map((level) => level.textContent.trim());
}
