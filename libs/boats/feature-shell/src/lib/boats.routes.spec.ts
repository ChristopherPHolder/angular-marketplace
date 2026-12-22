import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { boatsRoutes } from './boats.routes';

describe('boatsRoutes', () => {
  it('opens on the listings', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(boatsRoutes)] });

    await RouterTestingHarness.create('/');

    expect(await screen.findByRole('heading', { name: 'Boats' })).toBeTruthy();
  });
});
