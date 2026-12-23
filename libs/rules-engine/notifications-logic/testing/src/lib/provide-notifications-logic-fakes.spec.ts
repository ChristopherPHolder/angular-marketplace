import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import { provideNotificationsLogicFakes } from './provide-notifications-logic-fakes';

describe(provideNotificationsLogicFakes, () => {
  it('starts with a few rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideNotificationsLogicFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(NotificationsLogicStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideNotificationsLogicFakes({
          businessRules: [businessRuleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(BusinessRuleRepositoryFake).getBusinessRules(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideNotificationsLogicFakes()],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BusinessRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
