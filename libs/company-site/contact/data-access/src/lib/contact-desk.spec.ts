import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ContactDesk } from './contact-desk';

describe(ContactDesk, () => {
  it('says which form somebody filled in', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'orbit' }), provideApiClientFake()],
    });
    const received: unknown[] = [];
    TestBed.inject(ApiClientFake).onPost(
      'markets/orbit/requests',
      ({ body }) => {
        received.push(body);
        return { id: 'demo:1' };
      },
    );

    await TestBed.inject(ContactDesk).ask('talk-to-sales', { name: 'Juno' });

    expect(received).toEqual([
      { kind: 'company-site/contact/talk-to-sales', answers: { name: 'Juno' } },
    ]);
  });
});
