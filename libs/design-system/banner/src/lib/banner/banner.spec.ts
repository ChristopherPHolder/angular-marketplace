import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Banner } from './banner';

describe(Banner, () => {
  it('can be found by its name', async () => {
    mountBanner();

    const banner = await screen.findByRole('region', { name: 'News' });

    expect(banner.textContent).toContain('Free shipping');
  });

  it('goes away when closed and tells its owner', async () => {
    const { open, getBanner } = mountBanner();

    await userEvent.click(await screen.findByRole('button', { name: 'Hide' }));

    await expect.poll(getBanner).toBeNull();
    expect(open()).toBe(false);
  });

  it('comes back when its owner opens it', async () => {
    const { open, getBanner } = mountBanner();
    open.set(false);
    await expect.poll(getBanner).toBeNull();

    open.set(true);

    await expect.poll(getBanner).not.toBeNull();
  });
});

function mountBanner() {
  const open = signal(true);

  @Component({
    imports: [Banner],
    template: `<ds-banner label="News" closeLabel="Hide" [(open)]="open">
      Free shipping this week
      <a slot="actions" href="/deals">See deals</a>
    </ds-banner>`,
  })
  class Host {
    protected readonly open = open;
  }

  TestBed.createComponent(Host);

  return {
    open,
    getBanner: () => screen.queryByRole('region', { name: 'News' }),
  };
}
