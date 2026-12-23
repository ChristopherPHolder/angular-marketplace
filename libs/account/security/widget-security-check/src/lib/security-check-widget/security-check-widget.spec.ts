import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideSecurityFakes } from '@marketplace/account/security/testing';
import { AccountSecurityFake } from '@marketplace/core/authentication/testing';
import { SecondStep } from '@marketplace/core/authentication/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import { SecurityCheckOptions } from '../security-check-options';
import { SecurityCheckWidget } from './security-check-widget';

describe(SecurityCheckWidget, () => {
  it('leads to what would help most', async () => {
    mountCheck({ secondStep: { isOn: false, codesLeft: 0 } });

    const link = await screen.findByRole('link', {
      name: 'Turn on two-step sign-in',
    });

    expect(link.getAttribute('href')).toBe(
      '/wheels/account/security/two-step-sign-in',
    );
    expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe(
      '1 of 2 done',
    );
  });

  it('says how few recovery codes are left', async () => {
    mountCheck({ secondStep: { isOn: true, codesLeft: 1 } });

    expect(await screen.findByText(/Recovery codes left: 1/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('gets out of the way when everything is done, where a market wants that', async () => {
    const { element } = mountCheck({
      secondStep: { isOn: true, codesLeft: 8 },
      options: { whenDone: 'hide' },
    });

    await expect.poll(() => element.children.length).toBe(0);
  });

  function mountCheck({
    secondStep,
    options = {},
  }: {
    secondStep: SecondStep;
    options?: Partial<SecurityCheckOptions>;
  }) {
    TestBed.configureTestingModule({
      providers: [provideSecurityFakes(), provideWidget({ options })],
    });
    const account = TestBed.inject(AccountSecurityFake);
    account.setSecondStep(secondStep);
    // Nobody forgot anything, whatever day it is.
    void account.signOutOthers();
    const { nativeElement } = TestBed.createComponent(SecurityCheckWidget);
    return { element: nativeElement as HTMLElement };
  }
});
