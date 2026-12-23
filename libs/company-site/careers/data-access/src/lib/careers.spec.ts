import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Job } from '@marketplace/entities/job/model';
import { Careers } from './careers';

const job: Job = {
  id: 'demo:1',
  status: 'open',
  title: 'Bookkeeper',
  team: 'finance',
  kind: 'full-time',
  workplace: 'hybrid',
  level: 'some',
  city: 'Port Alder',
  country: 'NL',
  summary: 'You know what we earned before the month is over.',
  about: 'You match payments with orders.',
  tasks: ['Close the month'],
  skills: ['You like order'],
  offers: [],
  payFrom: { amount: 3000, currency: 'EUR' },
  payTo: { amount: 3600, currency: 'EUR' },
  hours: 38,
  questions: [],
  managerId: 'demo:3',
  managerName: 'Noor Vale',
  places: 1,
};

describe(Careers, () => {
  it('only shows jobs somebody can still apply for', async () => {
    const { careers, api } = setup();
    api.onGet('markets/orbit/jobs', {
      items: [job, { ...job, id: 'demo:2', closesAt: '2020-01-01T00:00:00Z' }],
      total: 2,
      page: 1,
      pageSize: 100,
    });

    const open = TestBed.runInInjectionContext(() => careers.open());

    await expect
      .poll(() => open.jobs().map(({ id }) => id))
      .toEqual(['demo:1']);
  });
});

function setup() {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideMarket({ market: 'orbit' }),
      provideApiClientFake(),
    ],
  });
  return {
    careers: TestBed.inject(Careers),
    api: TestBed.inject(ApiClientFake),
  };
}
