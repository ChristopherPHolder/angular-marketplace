import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Due } from './due';

const inHours = (hours: number) =>
  new Date(Date.now() + hours * 3_600_000).toISOString();

describe(Due, () => {
  it.each([
    [-2, /^Late since/],
    [5, /^Within a day$/],
    [72, /^Until/],
  ])('says it for something due in %i hours', async (hours, words) => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    TestBed.createComponent(Due, {
      bindings: [inputBinding('at', () => inHours(hours))],
    });

    expect(await screen.findByText(words)).toBeInstanceOf(HTMLElement);
  });
});
