import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { documentMother } from '@marketplace/entities/document/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { DocumentInspector } from './document-inspector/document-inspector';
import { DocumentWays } from './document-ways/document-ways';

describe('ways of looking at documents', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = documentMother.list(3);
    const fixture = TestBed.createComponent(DocumentWays, {
      bindings: [inputBinding('documents', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(DocumentInspector, {
      bindings: [
        inputBinding('document', () => documentMother.build()),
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
