import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SkipLink } from './skip-link';

describe(SkipLink, () => {
  it('is the first stop and jumps to the content', async () => {
    TestBed.createComponent(Page);
    const content = await screen.findByRole('main');

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');

    expect(document.activeElement).toBe(content);
  });
});

@Component({
  imports: [SkipLink],
  template: `
    <button [dsSkipLink]="content">Skip to content</button>
    <a href="#menu">Menu</a>
    <main #content tabindex="-1">Content</main>
  `,
})
class Page {}
