import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  SegmentStatus,
  segmentTitle,
} from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { provideAudiencesFakes } from '@marketplace/personalization/audiences/testing';
import { AudiencePage } from '../audience-page/audience-page';

describe(AudiencePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(segmentTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(segmentTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(segmentTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active' }),
    );

    await expect
      .poll(() => fake.getSegments())
      .toMatchObject([{ status: 'active' }]);
  });

  const ONE = segmentMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: SegmentStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideAudiencesFakes({ segments: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(SegmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AudiencePage);
    return fake;
  }
});
