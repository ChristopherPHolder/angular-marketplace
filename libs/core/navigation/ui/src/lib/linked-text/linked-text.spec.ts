import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LinkedText } from './linked-text';

describe(LinkedText, () => {
  it('links the words in brackets, and says the sentence without them', () => {
    const sentence = mountLinkedText('I agree to the [terms] of this market');

    expect(sentence.textContent).toBe('I agree to the terms of this market');
    expect(
      screen.getByRole('link', { name: 'terms' }).getAttribute('href'),
    ).toBe('/wheels/content/terms');
  });

  it('links all of it when nobody said which words', () => {
    mountLinkedText('Read the terms');

    expect(screen.getByRole('link', { name: 'Read the terms' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountLinkedText(text: string): HTMLElement {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'wheels' })],
    });
    const fixture = TestBed.createComponent(LinkedText, {
      bindings: [
        inputBinding('text', () => text),
        inputBinding('link', () => 'content/terms'),
      ],
    });
    fixture.detectChanges();
    return fixture.nativeElement;
  }
});
