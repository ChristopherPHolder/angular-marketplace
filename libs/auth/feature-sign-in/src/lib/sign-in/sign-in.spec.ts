import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthStore } from '@marketplace/auth/data-access';
import { SignIn } from './sign-in';

describe('SignIn', () => {
  async function signIn(redirect?: string) {
    const navigate = vi
      .spyOn(TestBed.inject(Router), 'navigateByUrl')
      .mockResolvedValue(true);
    const fixture = TestBed.createComponent(SignIn);
    fixture.componentRef.setInput('redirect', redirect);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    return navigate;
  }

  it('signs in and returns to the requested page', async () => {
    const navigate = await signIn('/checkout');
    expect(TestBed.inject(AuthStore).signedIn()).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/checkout');
  });

  it('ignores redirects to other sites', async () => {
    expect(await signIn('//evil.example')).toHaveBeenCalledWith('/');
  });
});
