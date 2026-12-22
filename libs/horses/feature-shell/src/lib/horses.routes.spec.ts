import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { horsesRoutes } from './horses.routes';

describe('horsesRoutes', () => {
  it('opens on the listings', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(horsesRoutes)],
    });

    await RouterTestingHarness.create('/');

    expect(await screen.findByRole('heading', { name: 'Horses' })).toBeTruthy();
  });
});
