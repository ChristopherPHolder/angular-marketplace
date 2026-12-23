import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { EscalationsStore } from '@marketplace/helpdesk/escalations/data-access';
import { provideEscalationsFakes } from './provide-escalations-fakes';

describe(provideEscalationsFakes, () => {
  it('starts with a few cases', async () => {
    TestBed.configureTestingModule({
      providers: [provideEscalationsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EscalationsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEscalationsFakes({
          cases: [caseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CaseRepositoryFake).getCases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEscalationsFakes()] });
    TestBed.inject(CaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
