import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { DemoPeople } from './demo-people';

const ADA = {
  name: 'Ada Field',
  email: 'ada@mail.invalid',
  password: 'demo',
  role: 'buyer',
};

describe(DemoPeople, () => {
  it('signs somebody in with one click', async () => {
    const api = mount();
    api.onPost('session', { id: 'demo:1', name: ADA.name, permissions: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign in as Ada Field' }),
    );

    await expect
      .poll(() => screen.getByRole('button').textContent?.trim())
      .toBe('Signed in');
    expect(api.writes).toMatchObject([
      { path: 'session', body: { email: ADA.email, password: 'demo' } },
    ]);
  });

  it('says so when that fails, and lets them try again', async () => {
    mount().fail('POST', 'session', 503, 'Busy');
    const button = await screen.findByRole('button');

    await userEvent.click(button);

    expect((await screen.findByRole('alert')).textContent).toContain(
      'Try again',
    );
    expect(button).toHaveProperty('disabled', false);
  });

  it('is not there when there is nobody to be', async () => {
    mount([]);
    await TestBed.inject(ApiClientFake).get('demo-people');

    expect(screen.queryByRole('heading')).toBeNull();
  });

  function mount(people: readonly (typeof ADA)[] = [ADA]): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        { provide: ErrorReporter, useValue: { report: vi.fn() } },
        provideSession(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('demo-people', people).onGet('session', null);
    TestBed.createComponent(DemoPeople);
    return api;
  }
});
