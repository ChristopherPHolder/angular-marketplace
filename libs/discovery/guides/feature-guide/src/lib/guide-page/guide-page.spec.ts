import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideGuidesFakes } from '@marketplace/discovery/guides/testing';
import { Guide, GUIDE_KIND } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { GuidePage } from '../guide-page/guide-page';

describe(GuidePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(GUIDE_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(GUIDE_KIND.titleOf(ONE));
  });

  it('has what an editor wrote, or the sections of an older one', async () => {
    const { sections, ...older } = ONE;
    const quote = { id: 'b1', kind: 'quote' as const, quote: 'Row!', by: '' };
    openPage({ guide: { ...older, sections, body: [quote] } });

    await screen.findByText('Row!');
    expect(screen.queryByText(sections[0].text)).toBeNull();

    TestBed.resetTestingModule();
    openPage({ guide: { ...older, sections, body: undefined } });
    await screen.findByText(sections[0].text);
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
      (await screen.findAllByText(GUIDE_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(GUIDE_KIND.titleOf(ONE));
    expect(screen.queryByText('Views')).toBeNull();
  });

  const ONE = guideMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    guide = ONE,
    refusal,
  }: {
    readonly guide?: Guide;
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideGuidesFakes({ guides: [guide] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(GuideRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(GuidePage);
    return fake;
  }
});
