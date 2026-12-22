import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthStore } from '@marketplace/auth/data-access';
import { BagStore } from '@marketplace/payments/data-access';

@Component({
  selector: 'mkt-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly auth = inject(AuthStore);
  protected readonly bag = inject(BagStore);
}
