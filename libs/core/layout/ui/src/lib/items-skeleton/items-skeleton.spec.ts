import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ItemsSkeleton } from './items-skeleton';

describe(ItemsSkeleton, () => {
  it('draws as many as it is told to, in their heights', async () => {
    TestBed.createComponent(ItemsSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('heights', () => ['200px', '52px']),
      ],
    });
    const group = await screen.findByRole('group', { name: 'Loading' });
    const readHeights = () =>
      [...group.children].map((one) => (one as HTMLElement).style.blockSize);

    await expect.poll(readHeights).toEqual(['200px', '52px', '52px']);
    expect(group.ariaBusy).toBe('true');
  });
});
