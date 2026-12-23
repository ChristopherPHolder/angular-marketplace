import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { CompaniesFake } from '@marketplace/core/authentication/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { ChooseACompanyPage } from './choose-a-company-page';

describe(ChooseACompanyPage, () => {
  it('acts for another company from now on', async () => {
    const { companies, url } = openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: /North Quay/ }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    await expect.poll(url).toBe('/wheels');
    expect(companies.getCurrent()?.name).toBe('North Quay');
  });

  it('lets somebody act for themselves', async () => {
    const { companies, url } = openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: /Ada Field/ }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    await expect.poll(url).toBe('/wheels');
    expect(companies.getCurrent()).toBeUndefined();
  });

  it('starts with who they act for already', async () => {
    openPage();

    const current = await screen.findByRole('radio', { name: /Harbour/ });

    await expect.poll(() => (current as HTMLInputElement).checked).toBe(true);
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideAccessFakes(),
        provideSignedInUser({
          id: 'demo:1',
          name: 'Ada Field',
          permissions: [],
        }),
      ],
    });
    TestBed.createComponent(ChooseACompanyPage);
    const router = TestBed.inject(Router);
    return {
      companies: TestBed.inject(CompaniesFake),
      url: () => router.url,
    };
  }
});
