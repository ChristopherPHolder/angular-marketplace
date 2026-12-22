import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Breadcrumb, BreadcrumbItem } from './breadcrumb';

describe(Breadcrumb, () => {
  it('links every step but the page itself', async () => {
    const { getLinks, getCurrent } = mountBreadcrumb();

    await expect.poll(getLinks).toEqual(['Home', 'Shoes']);
    expect(getCurrent()).toBe('Trail runner');
  });

  it('leads to where the step says', async () => {
    mountBreadcrumb();

    const link = await screen.findByRole('link', { name: 'Shoes' });

    expect(link.getAttribute('href')).toBe('/shoes');
  });

  it('leaves out the middle of a long trail', async () => {
    const { items, getLinks } = mountBreadcrumb();

    items.set(LONG_TRAIL);

    await expect.poll(getLinks).toEqual(['Home', 'Running']);
  });

  it('shows the whole trail when asked, and moves focus along', async () => {
    const { items, getLinks } = mountBreadcrumb();
    items.set(LONG_TRAIL);

    await userEvent.click(await screen.findByRole('button', { name: 'More' }));

    await expect.poll(getLinks).toEqual(['Home', 'Shoes', 'Men', 'Running']);
    await expect.poll(() => document.activeElement?.textContent).toBe('Shoes');
  });
});

const LONG_TRAIL: readonly BreadcrumbItem[] = [
  { label: 'Home', link: '/' },
  { label: 'Shoes', link: '/shoes' },
  { label: 'Men', link: '/shoes/men' },
  { label: 'Running', link: '/shoes/men/running' },
  { label: 'Trail runner' },
];

function mountBreadcrumb() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const items = signal<readonly BreadcrumbItem[]>([
    { label: 'Home', link: '/' },
    { label: 'Shoes', link: '/shoes' },
    { label: 'Trail runner' },
  ]);

  TestBed.createComponent(Breadcrumb, {
    bindings: [
      inputBinding('items', items),
      inputBinding('label', () => 'You are here'),
      inputBinding('moreLabel', () => 'More'),
    ],
  });

  return {
    items,
    getLinks: () =>
      screen.queryAllByRole('link').map((link) => link.textContent),
    getCurrent: () => document.querySelector('[aria-current]')?.textContent,
  };
}
