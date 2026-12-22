import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSecurityFakes } from '@marketplace/account/security/testing';
import { AccountSecurityFake } from '@marketplace/core/authentication/testing';
import { FileSaver } from '@marketplace/core/documents/data-access';
import { TwoStepSignInPage } from './two-step-sign-in-page';

describe(TwoStepSignInPage, () => {
  it('turns on with a code from the app, and hands over recovery codes once', async () => {
    const { account } = openPage();

    await press('Set it up');
    expect(await screen.findByText(/^GEZD GNBV/)).toBeInstanceOf(HTMLElement);
    await userEvent.type(
      await screen.findByLabelText(/The six digits/),
      AccountSecurityFake.CODE,
    );

    expect(await screen.findByText('abcde-fghjk')).toBeInstanceOf(HTMLElement);
    expect(await account.secondStep()).toMatchObject({ isOn: true });
  });

  it('only goes on once somebody kept the codes', async () => {
    openPage({ codesLeft: 1 });
    await press('Get new recovery codes');
    const done = await screen.findByRole('button', { name: 'Done' });
    expect(done).toHaveProperty('disabled', true);

    await userEvent.click(screen.getByLabelText('I keep them somewhere safe'));
    await userEvent.click(done);

    expect(
      await screen.findByText('You have 2 recovery codes left.', {
        exact: false,
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('abcde-fghjk')).toBeNull();
  });

  it('saves the codes as a file', async () => {
    const { files } = openPage({ codesLeft: 1 });
    await press('Get new recovery codes');

    await press('Save as a file');

    expect(files.saved).toEqual({
      name: 'wheels-recovery-codes.txt',
      content: 'abcde-fghjk\nmnpqr-stuvw\n',
    });
  });

  it('explains a wrong code and keeps the key', async () => {
    openPage();
    await press('Set it up');

    await userEvent.type(
      await screen.findByLabelText(/The six digits/),
      '000000',
    );

    expect((await screen.findByRole('alert')).textContent).toContain(
      'doesn’t match',
    );
    expect(screen.getByText(/^GEZD GNBV/)).toBeInstanceOf(HTMLElement);
  });

  it('asks before it is turned off', async () => {
    const { account } = openPage({ codesLeft: 8 });
    await press('Turn it off');
    const question = await screen.findByRole('dialog', { hidden: true });

    await userEvent.click(
      within(question).getByRole('button', {
        name: 'Turn it off now',
        hidden: true,
      }),
    );

    expect(
      await screen.findByRole('button', { name: 'Set it up' }),
    ).toBeInstanceOf(HTMLElement);
    expect(await account.secondStep()).toMatchObject({ isOn: false });
  });

  it('shows somebody who isn’t confirmed only whether it is on', async () => {
    openPage({ codesLeft: 8, isConfirmed: false });

    expect(await screen.findByText(/It’s on/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Turn it off' })).toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage({
    codesLeft,
    isConfirmed = true,
  }: { codesLeft?: number; isConfirmed?: boolean } = {}) {
    const files = new FileSaverFake();
    TestBed.configureTestingModule({
      providers: [
        provideSecurityFakes({ isConfirmed }),
        { provide: FileSaver, useValue: files },
      ],
    });
    const account = TestBed.inject(AccountSecurityFake);
    if (codesLeft) account.setSecondStep({ isOn: true, codesLeft });
    TestBed.createComponent(TwoStepSignInPage);
    return { account, files };
  }
});

/** jsdom can't download anything. */
class FileSaverFake {
  saved: { readonly name: string; readonly content: string } | undefined;

  save(name: string, content: string): void {
    this.saved = { name, content };
  }
}
