import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideHiringFakes } from '@marketplace/company-site/applications/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { JobApplication } from '@marketplace/entities/job-application/model';
import { jobApplicationMother } from '@marketplace/entities/job-application/testing';
import { NewApplicantsWidget } from './new-applicants-widget';

const applicant = (
  id: number,
  name: string,
  status: JobApplication['status'],
) =>
  jobApplicationMother.build({
    id: `demo:${id}`,
    name,
    status,
    updatedAt: `2026-03-0${9 - id}T09:00:00Z`,
  });

describe(NewApplicantsWidget, () => {
  it('has whoever waits longest first, and how many more there are', async () => {
    showWidget([
      applicant(1, 'Juno Hale', 'new'),
      applicant(2, 'Oda Finch', 'new'),
      applicant(3, 'Pim Arden', 'interview'),
    ]);

    const link = await screen.findByRole('link', { name: 'Oda Finch' });
    expect(link.getAttribute('href')).toContain('applicant/demo:2');
    expect(screen.queryByText('Juno Hale')).toBeNull();
    expect(screen.getByRole('link', { name: 'All 2 of them' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when everybody has been read', async () => {
    showWidget([applicant(3, 'Pim Arden', 'interview')]);

    expect(
      await screen.findByText('Everybody who applied has been read.'),
    ).toBeInstanceOf(HTMLElement);
  });

  function showWidget(applications: readonly JobApplication[]) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: { count: 1 } }),
        provideHiringFakes({ applications }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(NewApplicantsWidget);
  }
});
