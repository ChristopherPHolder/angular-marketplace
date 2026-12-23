import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { certificateMother } from '@marketplace/entities/certificate/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CertificateInspector } from './certificate-inspector/certificate-inspector';
import { CertificateWays } from './certificate-ways/certificate-ways';

describe('ways of looking at certificates', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = certificateMother.list(3);
    const fixture = TestBed.createComponent(CertificateWays, {
      bindings: [inputBinding('certificates', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CertificateInspector, {
      bindings: [
        inputBinding('certificate', () => certificateMother.build()),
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
