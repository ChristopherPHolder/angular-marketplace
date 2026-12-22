import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  provideSignedInUser,
  signIn,
  userMother,
} from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { IfPermission } from './if-permission';

describe(IfPermission, () => {
  it('shows what somebody may use', async () => {
    mountOrderAs(userMother.seller({ permissions: ['order.refund'] }));

    await expect.poll(getButtonNames).toEqual(['Refund']);
  });

  it('shows the alternative to everybody else', async () => {
    mountOrderAs(userMother.buyer());

    await expect.poll(getButtonNames).toEqual(['Ask for access']);
  });

  it('follows a change of permissions', async () => {
    mountOrderAs(userMother.buyer());
    await expect.poll(getButtonNames).toEqual(['Ask for access']);

    signIn(userMother.seller({ permissions: ['order.refund'] }));

    await expect.poll(getButtonNames).toEqual(['Refund']);
  });

  it('keeps what was typed when other permissions change', async () => {
    mountOrderAs(userMother.seller({ permissions: ['order.refund'] }));
    const reason = await screen.findByLabelText<HTMLInputElement>('Reason');
    await userEvent.type(reason, 'Too small');

    signIn(
      userMother.seller({
        name: 'Cleo',
        permissions: ['order.refund', 'listing.publish'],
      }),
    );
    await screen.findByText('Cleo');

    expect(screen.getByLabelText<HTMLInputElement>('Reason').value).toBe(
      'Too small',
    );
  });

  function getButtonNames() {
    return screen.queryAllByRole('button').map((button) => button.textContent);
  }

  function mountOrderAs(user: ReturnType<typeof userMother.buyer>) {
    TestBed.configureTestingModule({ providers: [provideSignedInUser(user)] });
    TestBed.createComponent(Order);
  }
});

@Component({
  selector: 'core-order',
  imports: [IfPermission],
  template: `
    <p>{{ session.user()?.name }}</p>
    <div *corePermission="'order.refund'; else ask">
      <label>Reason <input /></label>
      <button type="button">Refund</button>
    </div>
    <ng-template #ask>
      <button type="button">Ask for access</button>
    </ng-template>
  `,
})
class Order {
  protected readonly session = inject(Session);
}
