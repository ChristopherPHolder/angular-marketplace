import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import {
  TrackerFake,
  provideTrackerFake,
} from '@marketplace/core/tracking/testing';
import { ActionsMenu } from './actions-menu';

describe(ActionsMenu, () => {
  it('has the most useful action in sight, and the others behind it', async () => {
    const actions = mountMenu();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make an offer' }),
    );

    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Report it' }),
    );

    expect(actions.ran()).toEqual([
      { name: 'offer.start', params: { listingId: 'demo:4' } },
      { name: 'report.start', params: { listingId: 'demo:4' } },
    ]);
  });

  it('puts the next one in sight when this market lacks the first', async () => {
    mountMenu('offer.start');

    expect(
      await screen.findByRole('button', { name: 'Report it' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Make an offer')).toBeNull();
  });

  it('makes only what the page is there for stand out', async () => {
    mountMenu();
    const offer = await screen.findByRole('button', { name: 'Make an offer' });

    expect(offer.dataset['variant']).toBe('primary');
    expect(
      screen.getByRole('button', { name: 'More' }).dataset['variant'],
    ).not.toBe('primary');
  });

  it('copies the link, which counts as sharing it', async () => {
    const user = userEvent.setup();
    mountMenu();
    await user.click(await screen.findByRole('button', { name: 'More' }));

    await user.click(
      await screen.findByRole('menuitem', { name: 'Copy the link' }),
    );

    await expect
      .poll(() => screen.getByRole('status').textContent)
      .toBe('Copied');
    await expect(navigator.clipboard.readText()).resolves.toBe(location.href);
    expect(TestBed.inject(TrackerFake).events()).toEqual([
      { type: 'click', target: 'link.share', listing: 'demo:4' },
    ]);
  });

  function mountMenu(...unavailable: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideActionsFake(), provideTrackerFake()],
    });
    const actions = TestBed.inject(ActionsFake);
    actions.setUnavailable(...unavailable);
    TestBed.createComponent(ActionsMenu, {
      bindings: [
        inputBinding('params', () => ({ listingId: 'demo:4' })),
        inputBinding('actions', () => [
          {
            name: 'offer.start',
            label: 'Make an offer',
            icon: 'tag',
            isMain: true,
          },
          { name: 'report.start', label: 'Report it', icon: 'flag' },
        ]),
      ],
    });
    return actions;
  }
});
