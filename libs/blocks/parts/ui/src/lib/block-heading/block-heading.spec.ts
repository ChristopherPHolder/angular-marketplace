import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BlockHeading } from '../block-heading/block-heading';

describe(BlockHeading, () => {
  it('leaves no empty heading behind', async () => {
    TestBed.createComponent(BlockHeading, {
      bindings: [inputBinding('text', () => 'Only a sentence')],
    });

    expect(await screen.findByText('Only a sentence')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('can be found by a link to its heading', async () => {
    TestBed.createComponent(BlockHeading, {
      bindings: [inputBinding('heading', () => 'Größen & Maße')],
    });

    expect(
      await screen.findByRole('heading', { name: 'Größen & Maße' }),
    ).toHaveProperty('id', 'größen-maße');
  });

  it.each([1, 2] as const)('can be a heading of level %i', async (level) => {
    TestBed.createComponent(BlockHeading, {
      bindings: [
        inputBinding('heading', () => 'Close to you'),
        inputBinding('level', () => level),
      ],
    });

    expect(
      await screen.findByRole('heading', { level, name: 'Close to you' }),
    ).toBeInstanceOf(HTMLElement);
  });
});
