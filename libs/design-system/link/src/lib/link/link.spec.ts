import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Link } from './link';

describe(Link, () => {
  it('stays in the same tab', async () => {
    TestBed.createComponent(Footer);

    const link = await screen.findByRole('link', { name: 'Terms' });

    expect(link.getAttribute('href')).toBe('/terms');
    expect(link.hasAttribute('target')).toBe(false);
  });

  it('warns about a new tab in its name', async () => {
    TestBed.createComponent(Footer);

    const link = await screen.findByRole('link', {
      name: /Track your parcel\s*opens in a new tab/,
    });

    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener');
  });

  it('shows no icon on a link that stays', async () => {
    TestBed.createComponent(Footer);

    const link = await screen.findByRole('link', { name: 'Terms' });

    expect(link.textContent.trim()).toBe('Terms');
    expect(link.childElementCount).toBe(0);
  });
});

@Component({
  imports: [Link],
  template: `
    <a dsLink href="/terms">Terms</a>
    <a dsLink href="https://parcels.example" newTabLabel="opens in a new tab"
      >Track your parcel</a
    >
  `,
})
class Footer {}
