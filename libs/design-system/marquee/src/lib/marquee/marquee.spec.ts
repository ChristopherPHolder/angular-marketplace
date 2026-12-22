import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Marquee } from './marquee';

describe(Marquee, () => {
  it('is read once, though it is drawn twice', async () => {
    TestBed.createComponent(Brands);

    expect(await screen.findAllByText('Nordwind')).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: 'Nordwind' })).toHaveLength(1);
  });

  it('can be stopped and started again', async () => {
    const { componentInstance: brands } = TestBed.createComponent(Brands);

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    expect(brands.paused()).toBe(true);

    await userEvent.click(await screen.findByRole('button', { name: 'Play' }));

    expect(brands.paused()).toBe(false);
  });

  it('has a name', async () => {
    TestBed.createComponent(Brands);

    expect(
      await screen.findByRole('group', { name: 'Our brands' }),
    ).toBeTruthy();
  });
});

@Component({
  imports: [Marquee],
  template: `
    <ds-marquee
      label="Our brands"
      pauseLabel="Pause"
      playLabel="Play"
      [(paused)]="paused"
    >
      <ng-template><a href="/brands/nordwind">Nordwind</a></ng-template>
    </ds-marquee>
  `,
})
class Brands {
  readonly paused = signal(false);
}
