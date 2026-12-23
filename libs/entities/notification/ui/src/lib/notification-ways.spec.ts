import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { notificationMother } from '@marketplace/entities/notification/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { NotificationInspector } from './notification-inspector/notification-inspector';
import { NotificationWays } from './notification-ways/notification-ways';

describe('ways of looking at notifications', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = notificationMother.list(3);
    const fixture = TestBed.createComponent(NotificationWays, {
      bindings: [inputBinding('notifications', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(NotificationInspector, {
      bindings: [
        inputBinding('notification', () => notificationMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
