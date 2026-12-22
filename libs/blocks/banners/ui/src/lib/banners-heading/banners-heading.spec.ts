import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BannersHeading } from '../banners-heading/banners-heading';

describe(BannersHeading, () => {
  it('leaves no empty heading behind', async () => {
    TestBed.createComponent(BannersHeading, {
      bindings: [inputBinding('text', () => 'Only a sentence')],
    });

    expect(await screen.findByText('Only a sentence')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('is a heading of the second level, below the title of the page', async () => {
    TestBed.createComponent(BannersHeading, {
      bindings: [inputBinding('heading', () => 'Close to you')],
    });

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Close to you' }),
    ).toBeInstanceOf(HTMLElement);
  });
});
