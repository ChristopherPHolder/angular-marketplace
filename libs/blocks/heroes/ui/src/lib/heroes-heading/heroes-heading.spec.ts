import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { HeroesHeading } from '../heroes-heading/heroes-heading';

describe(HeroesHeading, () => {
  it('leaves no empty heading behind', async () => {
    TestBed.createComponent(HeroesHeading, {
      bindings: [inputBinding('text', () => 'Only a sentence')],
    });

    expect(await screen.findByText('Only a sentence')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('is a heading of the second level, below the title of the page', async () => {
    TestBed.createComponent(HeroesHeading, {
      bindings: [inputBinding('heading', () => 'Close to you')],
    });

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Close to you' }),
    ).toBeInstanceOf(HTMLElement);
  });
});
