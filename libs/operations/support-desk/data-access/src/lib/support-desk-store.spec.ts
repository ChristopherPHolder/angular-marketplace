import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { provideConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { SupportDeskStore } from './support-desk-store';

describe(SupportDeskStore, () => {
  it('lists again after something was removed', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(caseMother.build({ status: 'new' }))).toContainEqual({
      value: 'open',
      label: 'Open again',
    });
    expect(store.steps(caseMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, supportCaseFake } = createStore();
    const supportCase = caseMother.build({ status: 'new' });
    supportCaseFake.setCases([supportCase]);

    await expect(store.move(supportCase, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(supportCaseFake.getCases()).toMatchObject([{ status: 'open' }]);
  });

  it('loads again when it hears something', async () => {
    const { store, supportCaseFake } = createStore();
    supportCaseFake.setCases(caseMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    supportCaseFake.setCases(caseMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'case.opened',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/operations/support-desk/reply-templates';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('reply-templates'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('reply-templates', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCaseRepositoryFake(),
        provideConversationRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SupportDeskStore),
      api: TestBed.inject(ApiClientFake),
      supportCaseFake: TestBed.inject(CaseRepositoryFake),
    };
  }
});
