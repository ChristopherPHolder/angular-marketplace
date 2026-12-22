import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '@marketplace/auth/data-access';
import { PageHeader } from '@marketplace/shared/ui';

@Component({
  selector: 'auth-sign-in',
  imports: [PageHeader],
  templateUrl: './sign-in.html',
})
export class SignIn {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  /** Where to go afterwards, from the `redirect` query parameter. */
  readonly redirect = input<string>();

  protected signIn(): void {
    this.auth.signIn({ name: 'Demo user' });
    // Only follow paths on this site, never `//other.example`.
    const target = this.redirect();
    void this.router.navigateByUrl(
      target && /^\/(?![/\\])/.test(target) ? target : '/',
    );
  }
}
