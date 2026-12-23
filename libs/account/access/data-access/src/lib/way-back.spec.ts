import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { companySwitch } from './company-switch';
import { identityConfirm } from './identity-confirm';
import { signInStart } from './sign-in-start';
import { WayBack } from './way-back';

describe(WayBack, () => {
  it.each<[string, ActionHandler, string]>([
    ['sign-in.start', signInStart, '/wheels/account/access'],
    [
      'identity.confirm',
      identityConfirm,
      '/wheels/account/access/confirm-identity',
    ],
    [
      'company.switch',
      companySwitch,
      '/wheels/account/access/choose-a-company',
    ],
  ])('remembers where somebody was at %s', async (_action, handle, page) => {
    const { router } = await openAt('/wheels/earnings/payouts?month=3');

    await TestBed.runInInjectionContext(() => handle({}));

    expect(router.url).toBe(
      `${page}?returnTo=%2Fwheels%2Fearnings%2Fpayouts%3Fmonth%3D3`,
    );
  });

  it('goes on where somebody was', async () => {
    const { wayBack, router } = await openAt('/wheels/account/access');

    await wayBack.follow('/wheels/purchase/bag');

    expect(router.url).toBe('/wheels/purchase/bag');
  });

  it.each([undefined, 'https://evil.example', '//evil.example'])(
    'goes to the start page instead of %s',
    async (returnTo) => {
      const { wayBack, router } = await openAt('/wheels/account/access');

      await wayBack.follow(returnTo);

      expect(router.url).toBe('/wheels');
    },
  );

  async function openAt(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl(url);
    return { router, wayBack: TestBed.inject(WayBack) };
  }
});
