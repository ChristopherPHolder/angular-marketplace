import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { roleMother } from '@marketplace/entities/role/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RoleInspector } from './role-inspector/role-inspector';
import { RoleWays } from './role-ways/role-ways';

describe('ways of looking at roles', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = roleMother.list(3);
    const fixture = TestBed.createComponent(RoleWays, {
      bindings: [inputBinding('roles', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RoleInspector, {
      bindings: [
        inputBinding('role', () => roleMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(3);
  });
});
