import { TestBed } from '@angular/core/testing';
import { API_BASE_URL } from './api-base-url';

describe('API_BASE_URL', () => {
  it('defaults to the same origin', () => {
    expect(TestBed.inject(API_BASE_URL)).toBe('/api');
  });
});
